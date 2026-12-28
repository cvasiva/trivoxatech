const router      = require("express").Router();
const requireAuth = require("../middleware/auth");
const ContactSubmission = require("../models/ContactSubmission");

// ── normalise doc: expose _id as id ─────────────────────────
function normalize(doc) {
  const obj = doc.toObject ? doc.toObject() : doc;
  obj.id = String(obj._id);
  return obj;
}

// ── GET /api/submissions ─────────────────────────────────────
router.get("/", requireAuth, async (req, res) => {
  const filter = {};
  if (req.query.type)              filter.type = req.query.type;
  if (req.query.unread === "true") filter.read = false;

  const [docs, unread] = await Promise.all([
    ContactSubmission.find(filter).sort({ createdAt: -1 }),
    ContactSubmission.countDocuments({ read: false }),
  ]);

  res.json({ total: docs.length, unread, submissions: docs.map(normalize) });
});

// ── GET /api/submissions/stats ───────────────────────────────
router.get("/stats", requireAuth, async (_, res) => {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [total, unread, contacts, quotes, todayCount] = await Promise.all([
    ContactSubmission.countDocuments(),
    ContactSubmission.countDocuments({ read: false }),
    ContactSubmission.countDocuments({ type: "contact" }),
    ContactSubmission.countDocuments({ type: "quote" }),
    ContactSubmission.countDocuments({ createdAt: { $gte: today } }),
  ]);
  res.json({ total, unread, contacts, quotes, todayCount });
});

// ── PATCH /api/submissions/:id/read ─────────────────────────
router.patch("/:id/read", requireAuth, async (req, res) => {
  const { id } = req.params;
  if (!id || id === "undefined") return res.status(400).json({ error: "Invalid id" });
  await ContactSubmission.findByIdAndUpdate(id, { read: true, readAt: new Date() });
  res.json({ success: true });
});

// ── PATCH /api/submissions/:id ──────────────────────────────
router.patch("/:id", requireAuth, async (req, res, next) => {
  const { id } = req.params;
  const body = req.body || {};
  const allowedStatuses = ["new", "contacted", "counseling-scheduled", "follow-up", "converted", "closed"];
  const updates = {};

  if (!id || id === "undefined") return res.status(400).json({ error: "Invalid id" });
  if (body.status !== undefined) {
    if (!allowedStatuses.includes(body.status)) return res.status(400).json({ error: "Invalid inquiry status" });
    updates.status = body.status;
  }
  if (body.assignedCounselor !== undefined) {
    if (typeof body.assignedCounselor !== "string" || body.assignedCounselor.length > 120) {
      return res.status(400).json({ error: "Counselor name must be 120 characters or fewer" });
    }
    updates.assignedCounselor = body.assignedCounselor.trim();
  }
  if (body.followUpDate !== undefined) {
    if (body.followUpDate === "") updates.followUpDate = null;
    else if (typeof body.followUpDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(body.followUpDate) || !Number.isFinite(Date.parse(body.followUpDate))) {
      return res.status(400).json({ error: "Invalid follow-up date" });
    }
    else updates.followUpDate = new Date(body.followUpDate);
  }
  if (body.internalNotes !== undefined) {
    if (typeof body.internalNotes !== "string" || body.internalNotes.length > 4000) {
      return res.status(400).json({ error: "Internal notes must be 4000 characters or fewer" });
    }
    updates.internalNotes = body.internalNotes.trim();
  }
  if (body.followUpNote !== undefined) {
    if (typeof body.followUpNote !== "string" || body.followUpNote.trim().length > 1000) {
      return res.status(400).json({ error: "Follow-up note must be 1000 characters or fewer" });
    }
    if (body.followUpNote.trim()) updates.$push = { followUps: { note: body.followUpNote.trim() } };
  }
  if (!Object.keys(updates).length) return res.status(400).json({ error: "No inquiry fields provided" });

  try {
    const submission = await ContactSubmission.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!submission) return res.status(404).json({ error: "Submission not found" });
    res.json({ success: true, submission: { ...submission.toObject(), id: String(submission._id) } });
  } catch (error) {
    next(error);
  }
});

// ── DELETE /api/submissions/:id ──────────────────────────────
router.delete("/:id", requireAuth, async (req, res) => {
  const { id } = req.params;
  if (!id || id === "undefined") return res.status(400).json({ error: "Invalid id" });
  const result = await ContactSubmission.findByIdAndDelete(id);
  if (!result) return res.status(404).json({ error: "Submission not found" });
  res.json({ success: true });
});

module.exports = router;
