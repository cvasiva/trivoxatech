const router     = require("express").Router();
const nodemailer = require("nodemailer");
const ContactSubmission = require("../models/ContactSubmission");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  }[character]));
}

const DETAIL_FIELDS = [
  "currentLocation",
  "preferredTechnology",
  "candidateType",
  "experience",
  "learningMode",
  "preferredBatch",
  "targetRole",
  "careerService",
  "preferredContact",
];

// ── POST /api/contact ────────────────────────────────────────
router.post("/", async (req, res, next) => {
  try {
    const body = req.body || {};
    const { name, email, phone = "", interest = "", message = "", requestId, consent, details = {}, source = "" } = body;
    const requiresConsent = source === "contact-page";

    const errors = {};
    if (typeof name !== "string" || !name.trim()) errors.name = "Name is required";
    else if (name.trim().length > 120) errors.name = "Name is too long";
    if (typeof email !== "string" || !email.trim()) errors.email = "Email is required";
    else if (!isValidEmail(email.trim())) errors.email = "Invalid email address";
    if (typeof phone !== "string" || phone.length > 30) errors.phone = "Phone number must be 30 characters or fewer";
    else if (requiresConsent && !/^\+?[1-9]\d{7,14}$/.test(phone.replace(/[\s().-]/g, ""))) errors.phone = "A valid phone number is required";
    if (typeof interest !== "string") errors.interest = "Interested service must be text";
    else if (interest.length > 120) errors.interest = "Interested service is too long";
    if (typeof message !== "string" || message.length > 1000) errors.message = "Message must be 1000 characters or fewer";
    if (requiresConsent && consent !== true) errors.consent = "Contact consent is required";
    if (consent !== undefined && typeof consent !== "boolean") errors.consent = "Invalid contact consent";
    if (typeof source !== "string" || source.length > 80) errors.source = "Invalid form source";
    if (requestId !== undefined && (typeof requestId !== "string" || requestId.length > 120)) errors.requestId = "Invalid request identifier";
    if (!details || typeof details !== "object" || Array.isArray(details)) errors.details = "Invalid inquiry details";

    const cleanDetails = {};
    if (details && typeof details === "object" && !Array.isArray(details)) {
      for (const field of DETAIL_FIELDS) {
        const value = details[field];
        if (value === undefined || value === null || value === "") continue;
        if (typeof value !== "string" || value.length > 200) {
          errors.details = "Inquiry details must be text of 200 characters or fewer";
          break;
        }
        cleanDetails[field] = value.trim();
      }
    }

    if (Object.keys(errors).length) return res.status(400).json({ error: "Validation failed", errors });

    const submissionData = {
      type: "contact",
      requestId: requestId || undefined,
      source: source.trim(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.replace(/[\s().-]/g, ""),
      interest: interest.trim(),
      message: message.trim(),
      consent,
      details: cleanDetails,
    };

    let submission;
    try {
      submission = await ContactSubmission.create(submissionData);
    } catch (error) {
      if (error.code === 11000 && requestId) {
        const existing = await ContactSubmission.findOne({ requestId });
        if (existing) return res.json({ success: true, inquiryId: String(existing._id), duplicate: true });
      }
      throw error;
    }

    res.json({
      success: true,
      inquiryId: String(submission._id),
      message: "Your inquiry has been received. Our team will contact you shortly.",
    });

    const detailsText = DETAIL_FIELDS
      .filter((field) => cleanDetails[field])
      .map((field) => `${field}: ${cleanDetails[field]}`);
    sendNotification({
      subject: `New Contact Inquiry: ${name.trim()}`,
      text: [
        `Inquiry ID: ${submission._id}`,
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Phone: ${submission.phone}`,
        `Service: ${interest.trim()}`,
        ...detailsText,
        `Message: ${message.trim() || "Not provided"}`,
      ].join("\n"),
      html: `<h2>New Contact Inquiry</h2><table style="border-collapse:collapse;width:100%"><tr><td><b>Inquiry ID</b></td><td>${escapeHtml(submission._id)}</td></tr><tr><td><b>Name</b></td><td>${escapeHtml(name.trim())}</td></tr><tr><td><b>Email</b></td><td>${escapeHtml(email.trim())}</td></tr><tr><td><b>Phone</b></td><td>${escapeHtml(phone.trim())}</td></tr><tr><td><b>Service</b></td><td>${escapeHtml(interest.trim())}</td></tr>${detailsText.map((item) => {
        const [field, ...valueParts] = item.split(": ");
        return `<tr><td><b>${escapeHtml(field)}</b></td><td>${escapeHtml(valueParts.join(": "))}</td></tr>`;
      }).join("")}<tr><td><b>Message</b></td><td>${escapeHtml(message.trim() || "Not provided")}</td></tr></table>`,
    }).catch((error) => console.error("[EMAIL] background send failed:", error.message));
  } catch (error) {
    next(error);
  }
});

// ── Shared email helper ──────────────────────────────────────
async function sendNotification({ subject, text, html }) {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("[EMAIL] Skipped — SMTP_USER or SMTP_PASS not set in .env");
    return;
  }
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      tls: { rejectUnauthorized: false },
    });
    await transporter.sendMail({
      from: `"Trivoxa Website" <${process.env.SMTP_USER}>`,
      to:   process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
      subject,
      text,
      ...(html ? { html } : {}),
    });
    console.log("[EMAIL] ✅ Sent to", process.env.NOTIFY_EMAIL);
  } catch (err) {
    console.error("[EMAIL] ❌ Failed:", err.message);
  }
}

module.exports = router;
module.exports.sendNotification = sendNotification;
