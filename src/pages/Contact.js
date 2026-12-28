import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaPaperPlane, FaPhoneAlt,
  FaCheckCircle, FaMapMarkerAlt, FaWhatsapp, FaArrowRight,
} from "react-icons/fa";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { api } from "../utils/api";
import Footer from "../components/Footer";
import staticD from "../data/contactData.json";
import courseHubData from "../data/courseHubData.json";
import useSchema from "../hooks/useSchema";
import usePageData from "../hooks/usePageData";
import usePageMeta from "../hooks/usePageMeta";

function validGoogleFormUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !["docs.google.com", "forms.gle"].includes(url.hostname)) return "";
    return url.toString();
  } catch {
    return "";
  }
}

function configuredInquiryForms() {
  const generalUrl = validGoogleFormUrl(process.env.REACT_APP_GOOGLE_FORM_GENERAL_URL)
    || validGoogleFormUrl(process.env.REACT_APP_GOOGLE_FORM_URL)
    || DEFAULT_GOOGLE_FORM_URL;
  const configureServiceForm = (serviceUrl) => validGoogleFormUrl(serviceUrl) || generalUrl;

  return {
    general: { url: generalUrl },
    course: { url: configureServiceForm(process.env.REACT_APP_GOOGLE_FORM_COURSE_URL) },
    demo: { url: configureServiceForm(process.env.REACT_APP_GOOGLE_FORM_DEMO_URL) },
    placement: { url: configureServiceForm(process.env.REACT_APP_GOOGLE_FORM_PLACEMENT_URL) },
    workSupport: { url: configureServiceForm(process.env.REACT_APP_GOOGLE_FORM_WORK_SUPPORT_URL) },
    career: { url: configureServiceForm(process.env.REACT_APP_GOOGLE_FORM_CAREER_URL) },
  };
}

function inquiryFormKey(search) {
  const params = new URLSearchParams(search);
  const requested = `${params.get("form") || ""} ${params.get("service") || ""} ${params.get("interest") || ""}`.toLowerCase();
  if (requested.includes("demo")) return "demo";
  if (requested.includes("placement")) return "placement";
  if (requested.includes("work")) return "workSupport";
  if (/career|resume|naukri|linkedin|interview|mock/.test(requested)) return "career";
  if (/course|training|enroll/.test(requested)) return "course";
  return "general";
}

const phoneStyles = `
  .phone-wrap .react-tel-input .form-control {
    width: 100% !important; height: 48px !important; font-size: 14px !important;
    border-radius: 12px !important; padding-left: 58px !important;
    border: 1px solid #e2e8f0 !important; background: #f8fafc !important;
    color: #111827 !important; outline: none !important;
  }
  .phone-wrap .react-tel-input .form-control:focus {
    border-color: #4f46e5 !important; background: #fff !important;
    box-shadow: 0 0 0 4px rgba(79,70,229,0.12) !important;
  }
  .phone-wrap.error .react-tel-input .form-control {
    border-color: #dc2626 !important; background: #fff1f2 !important;
  }
  .phone-wrap .react-tel-input .flag-dropdown {
    border: 1px solid #e2e8f0 !important; border-right: none !important;
    border-radius: 12px 0 0 12px !important; background: #f1f5f9 !important;
  }
  .phone-wrap.error .react-tel-input .flag-dropdown { border-color: #dc2626 !important; }
  .phone-wrap .react-tel-input .country-list {
    border-radius: 10px !important; font-size: 13px !important;
    box-shadow: 0 8px 24px rgba(0,0,0,0.12) !important; z-index: 999 !important;
  }
  .phone-wrap .react-tel-input .country-list .country:hover,
  .phone-wrap .react-tel-input .country-list .country.highlight { background: #eef2ff !important; }
  .phone-wrap .react-tel-input .search-box {
    border-radius: 6px !important; font-size: 13px !important;
    border: 1px solid #e2e8f0 !important; padding: 6px 10px !important;
    width: calc(100% - 20px) !important;
  }
`;

const DEFAULT_GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeH3L4JTBue8k8YLOQLN-nWwNJLx4bRkHZ7GJlCCP3L36Tv7w/viewform?usp=header";

/* ================= HERO ================= */
function ContactHero({ d }) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-indigo-50 px-4 py-20 sm:px-6 sm:py-24 lg:px-16">
      <div aria-hidden="true" className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 right-0 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="relative mx-auto max-w-5xl text-center">
        <span className="inline-flex items-center rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-700 backdrop-blur">
          {d.hero.eyebrow}
        </span>
        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight text-slate-950 sm:text-5xl lg:text-6xl">
          {d.hero.title} <span className="bg-gradient-to-r from-indigo-700 to-indigo-600 bg-clip-text text-transparent">{d.hero.highlight}</span>{d.hero.title2}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">{d.hero.paragraph}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#contact-form" className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-800">
            Talk to Our Experts <FaArrowRight aria-hidden="true" />
          </a>
          <a href="#institute-location" className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">
            <FaMapMarkerAlt aria-hidden="true" /> Visit the Institute
          </a>
        </div>
      </div>
    </section>
  );
}



/* ================= CONTACT FORM ================= */
function createRequestId() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const EMPTY_INQUIRY = (interestedIn = "") => ({
  fullName: "", email: "", phone: "", currentLocation: "", interestedIn,
  preferredTechnology: "", candidateType: "", experience: "", learningMode: "",
  preferredBatch: "", targetRole: "", careerService: "", preferredContact: "",
  requirements: "", consent: false, requestId: createRequestId(),
});

const WORK_SUPPORT_TECHNOLOGIES = [
  "Java Full Stack", "Python Full Stack", "MERN Full Stack",
  "MEAN Full Stack", "Playwright Automation Testing",
];

function ContactForm({ d, initialInterest }) {
  const [form, setForm] = useState(() => EMPTY_INQUIRY(initialInterest));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [inquiryId, setInquiryId] = useState("");
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState("");
  const isTraining = ["it-course-training", "free-demo-class"].includes(form.interestedIn);
  const isPlacement = form.interestedIn === "placement-assistance";
  const isWorkSupport = form.interestedIn === "professional-work-support";
  const isCareer = ["interview-preparation", "mock-interviews", "resume-writing", "naukri-optimization", "linkedin-optimization", "career-counseling"].includes(form.interestedIn);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) next.phone = "Enter a valid international phone number.";
    if (!form.interestedIn) next.interestedIn = "Select a service.";
    if (!form.consent) next.consent = "Consent is required before we can contact you.";
    return next;
  };

  const onChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((previous) => ({ ...previous, [name]: "" }));
    if (sendError) setSendError("");
  };

  const onPhone = (value) => {
    setForm((previous) => ({ ...previous, phone: value }));
    if (errors.phone) setErrors((previous) => ({ ...previous, phone: "" }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setSendError("");
    try {
      const response = await api.submitContact({
        source: "contact-page",
        requestId: form.requestId,
        name: form.fullName.trim(),
        email: form.email.trim(),
        phone: `+${form.phone}`,
        interest: form.interestedIn,
        message: form.requirements.trim(),
        details: {
          currentLocation: form.currentLocation.trim(),
          preferredTechnology: form.preferredTechnology,
          candidateType: form.candidateType,
          experience: form.experience,
          learningMode: form.learningMode,
          preferredBatch: form.preferredBatch,
          targetRole: form.targetRole.trim(),
          careerService: form.careerService,
          preferredContact: form.preferredContact,
        },
        consent: form.consent,
      });
      if (!response.success) throw new Error("The inquiry could not be confirmed. Please try again.");
      setInquiryId(response.inquiryId || "");
      setSubmitted(true);
    } catch (error) {
      setSendError(error?.message || "Unable to submit your inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (name) =>
    `w-full min-h-[48px] rounded-xl border px-4 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:ring-4 ${
      errors[name] ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-red-100" : "border-slate-200 bg-slate-50 focus:border-indigo-500 focus:bg-white focus:ring-indigo-100"
    }`;

  if (submitted) {
    return (
      <div role="status" className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <FaCheckCircle className="mx-auto text-4xl text-green-600" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold text-gray-900">Thank you for contacting Trivoxa Technologies.</h3>
        <p className="mt-2 text-sm text-gray-600">Our team has received your inquiry and will contact you shortly.</p>
        {inquiryId && <p className="mt-3 text-xs font-medium text-gray-600">Inquiry reference: {inquiryId}</p>}
      </div>
    );
  }

  const selectField = (name, label, options, required = false) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-gray-700">{label}{required && <span className="text-red-500"> *</span>}</label>
      <select id={name} name={name} value={form[name]} onChange={onChange} className={inputClass(name)} required={required} aria-invalid={Boolean(errors[name])}>
        <option value="">Select an option</option>
        {options.map((option) => <option key={option.value || option} value={option.value || option}>{option.label || option}</option>)}
      </select>
      {errors[name] && <p className="text-xs text-red-600">{errors[name]}</p>}
    </div>
  );

  return (
    <>
      <style>{phoneStyles}</style>
      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-indigo-100/50 sm:p-8" noValidate>
        {sendError && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{sendError}</p>}

        <section className="space-y-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Your contact details</h3>
            <p className="mt-1 text-xs text-slate-500">Fields marked * are required.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name <span className="text-red-500">*</span></label>
              <input id="fullName" name="fullName" autoComplete="name" value={form.fullName} onChange={onChange} placeholder="Enter your full name" className={inputClass("fullName")} required aria-invalid={Boolean(errors.fullName)} />
              {errors.fullName && <p className="text-xs text-red-600">{errors.fullName}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address <span className="text-red-500">*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} placeholder="Enter your email address" className={inputClass("email")} required aria-invalid={Boolean(errors.email)} />
              {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-sm font-medium text-gray-700">Mobile Number <span className="text-red-500">*</span></label>
              <div className={`phone-wrap${errors.phone ? " error" : ""}`}>
                <PhoneInput
                  country="in"
                  value={form.phone}
                  onChange={onPhone}
                  inputProps={{ id: "phone", name: "phone", autoComplete: "tel", required: true, "aria-invalid": Boolean(errors.phone) }}
                  preferredCountries={["in", "us", "gb", "au", "ca", "ae"]}
                  enableSearch
                  searchPlaceholder="Search country..."
                  disableSearchIcon
                />
              </div>
              {errors.phone && <p className="text-xs text-red-600">{errors.phone}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="currentLocation" className="text-sm font-medium text-gray-700">Current Location</label>
              <input id="currentLocation" name="currentLocation" value={form.currentLocation} onChange={onChange} placeholder="City, country (optional)" className={inputClass("currentLocation")} />
            </div>
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-slate-100 bg-white p-4 sm:p-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900">What can we help you with?</h3>
            <p className="mt-1 text-xs text-slate-500">Choose a service to show the most relevant questions.</p>
          </div>
          {selectField("interestedIn", "Interested Service", d.form.interestOptions.filter((option) => option.value), true)}

          {(isTraining || isWorkSupport) && selectField(
            "preferredTechnology",
            isTraining ? "Preferred Course / Technology" : "Preferred Technology",
            (isWorkSupport ? WORK_SUPPORT_TECHNOLOGIES : courseHubData.courses.map((course) => course.title))
          )}

          {(isPlacement || isCareer || isWorkSupport) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {selectField("candidateType", "Candidate Type", ["Fresher", "Experienced professional", "Career switcher"])}
              {selectField("experience", "Total Experience", ["Fresher", "Less than 1 year", "1–3 years", "3–5 years", "5+ years"])}
            </div>
          )}

          {isTraining && (
            <div className="grid gap-4 sm:grid-cols-2">
              {selectField("learningMode", "Preferred Learning Mode", ["Online", "Classroom", "Hybrid"])}
              {selectField("preferredBatch", "Preferred Batch", ["Weekday", "Weekend", "Please advise"])}
            </div>
          )}

          {(isPlacement || isCareer) && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="targetRole" className="text-sm font-medium text-gray-700">Target Job Role</label>
                <input id="targetRole" name="targetRole" value={form.targetRole} onChange={onChange} placeholder="e.g. Full Stack Developer" className={inputClass("targetRole")} />
              </div>
              {isCareer && selectField("careerService", "Career Service", ["Interview Preparation", "Mock Interviews", "Resume Writing and Editing", "Naukri Profile Optimization", "LinkedIn Profile Optimization", "Career Counseling"])}
            </div>
          )}
        </section>

        <section className="space-y-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
          {selectField("preferredContact", "Preferred Contact Method", ["Phone call", "WhatsApp", "Email"])}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="requirements" className="text-sm font-medium text-gray-700">Message or Requirements</label>
            <textarea id="requirements" name="requirements" value={form.requirements} onChange={onChange} rows={4} maxLength={1000} placeholder="Tell us what guidance you need (optional)." className={`${inputClass("requirements")} min-h-[120px] resize-y`} />
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-white p-4 text-sm text-gray-600">
            <input type="checkbox" name="consent" checked={form.consent} onChange={onChange} className="mt-1 h-4 w-4 shrink-0 accent-indigo-700" />
            <span>I agree to be contacted by Trivoxa Technologies regarding this inquiry. <span className="text-red-500">*</span></span>
          </label>
          {errors.consent && <p className="-mt-2 text-xs text-red-600">{errors.consent}</p>}
        </section>

        <button type="submit" disabled={loading} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-700 to-indigo-800 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0">
          {loading ? "Sending inquiry..." : <><FaPaperPlane aria-hidden="true" /> Send Inquiry</>}
        </button>
        <p className="text-center text-xs text-gray-500">Your information will be used to respond to your inquiry.</p>
      </form>
    </>
  );
}

const INSTITUTE_ADDRESS = "MSR Mansion, 2nd Cross, Circle, Near Munnekolala Bus Stop, Munnekolala, Bengaluru, Karnataka 560037, India";
const INSTITUTE_PHONES = [
  { label: "+91 63623 83052", value: "+916362383052" },
  { label: "+91 99675 19024", value: "+919967519024" },
];
const WHATSAPP_URL = "https://wa.me/916300275894";
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(INSTITUTE_ADDRESS)}`;

/* ================= FORM + CONTACT DETAILS ================= */
function ContactMain({ d }) {
  const location = useLocation();
  const forms = configuredInquiryForms();
  const formKey = inquiryFormKey(location.search);
  const selectedForm = forms[formKey];
  const selectedInterest = {
    course: "it-course-training",
    demo: "free-demo-class",
    placement: "placement-assistance",
    workSupport: "professional-work-support",
    career: "career-counseling",
  }[formKey] || "";

  return (
    <section id="contact-form" className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-4xl">
          <div className="mb-7 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-700">Personalized Guidance</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{d.form.heading}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">{d.form.subheading}</p>
          </div>
          <div className="my-6 flex flex-col gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="text-sm font-bold text-slate-900">Prefer Google Forms?</p>
              <p className="mt-1 text-sm text-slate-600">Open the inquiry form in a new tab to submit directly through Google Forms.</p>
            </div>
            <a href={selectedForm.url} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3 text-sm font-bold text-indigo-800 transition hover:border-indigo-300 hover:bg-indigo-100">
              Open Google Form <FaArrowRight aria-hidden="true" />
            </a>
          </div>
          <ContactForm key={formKey} d={d} initialInterest={selectedInterest} />
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          <div className="group rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:col-span-2 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">Get in Touch</p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-950">Trivoxa Technologies</h2>
                <p className="mt-4 flex max-w-2xl gap-3 text-sm leading-6 text-slate-600">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-indigo-700" aria-hidden="true" />
                  <span>{INSTITUTE_ADDRESS}</span>
                </p>
              </div>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-800">
                Get Directions <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
              <FaPhoneAlt aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-950">Call Our Team</h3>
            <div className="mt-3 space-y-3">
              {INSTITUTE_PHONES.map((phone) => (
                <a key={phone.value} href={`tel:${phone.value}`} className="flex items-center gap-3 text-sm font-semibold text-slate-700 transition hover:text-indigo-700">
                  {phone.label} <FaArrowRight className="text-xs" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-green-200 bg-gradient-to-br from-green-50 to-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-100 text-green-700">
              <FaWhatsapp aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-950">Chat on WhatsApp</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">Connect with our course counselors.</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-800 transition hover:text-green-900">
              Start Conversation <FaArrowRight className="text-xs" aria-hidden="true" />
            </a>
          </div>
          <div className="rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-indigo-50 p-6 sm:col-span-2 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">Flexible Learning</p>
                <h3 className="mt-2 text-lg font-bold text-slate-950">Learning Options</h3>
              </div>
              <p className="max-w-2xl text-sm leading-6 text-slate-600">Online and classroom training options are available. Weekday and weekend batches are subject to availability; ask our team about current schedules.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InstituteLocation() {
  const [copyState, setCopyState] = useState("");
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(INSTITUTE_ADDRESS)}&output=embed`;

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(INSTITUTE_ADDRESS);
      setCopyState("Address copied.");
    } catch {
      setCopyState("Copy is unavailable in this browser; please select the address text.");
    }
  };

  return (
    <section id="institute-location" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 lg:items-center">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-indigo-50/60 p-6 shadow-sm sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">Visit Our Bengaluru Institute</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">Find Trivoxa Technologies</h2>
          <p className="mt-4 text-sm leading-6 text-slate-600">{INSTITUTE_ADDRESS}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-indigo-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-800">Open in Google Maps</a>
            <button onClick={copyAddress} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50">Copy Address</button>
            <a href={`tel:${INSTITUTE_PHONES[0].value}`} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50">Call Institute</a>
          </div>
          {copyState && <p role="status" className="mt-2 text-xs text-gray-600">{copyState}</p>}
        </div>
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl shadow-indigo-100/60">
          <iframe
            title="Map search for Trivoxa Technologies in Munnekolala, Bengaluru"
            src={mapUrl}
            className="h-[320px] w-full sm:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function ContactFAQs() {
  const questions = [
    ["How can I enroll in a course?", "Send a course inquiry using the form above. A counselor can share current course details and guide you through the next steps."],
    ["Do you provide online and classroom classes?", "Online and classroom learning options are available. Contact the team to confirm the mode for your preferred course and batch."],
    ["Can I attend a free demo before enrolling?", "Ask the team about free demo availability for your selected course and current schedule."],
    ["Do you provide placement assistance?", "Contact the team to discuss available placement guidance and interview preparation. Employment outcomes are not guaranteed."],
    ["Which technologies are available for work support?", "Work-support inquiries can cover Java Full Stack, Python Full Stack, MERN Full Stack, MEAN Full Stack and Playwright Automation Testing."],
    ["Can I visit the institute for career counseling?", "The institute address is listed above. Contact the team before visiting to arrange a suitable time."],
    ["How can I get information about fees and upcoming batches?", "Submit a course inquiry or call the team; fees and batch availability can be confirmed for your chosen course."],
  ];

  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-indigo-700">Helpful Answers</p>
        <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-slate-950">Common questions</h2>
        <div className="mt-8 divide-y divide-slate-100 rounded-3xl border border-slate-200 bg-white px-5 shadow-sm sm:px-7">
          {questions.map(([question, answer]) => (
            <details key={question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600">
                <span>{question}</span>
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-lg font-normal text-indigo-700 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 pr-10 text-sm leading-6 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= BOTTOM CTA ================= */
function BottomCTA() {
  const navigate = useNavigate();
  return (
    <section className="bg-gradient-to-r from-indigo-950 to-indigo-900 px-4 py-12 text-white sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Not sure which course to choose?</h2>
          <p className="mt-2 text-sm text-indigo-100">Talk with our team about your background, interests and learning goals.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => navigate("/contact?form=demo#contact-form")} className="rounded-lg border border-indigo-600 bg-white px-5 py-3 font-semibold text-indigo-700 hover:bg-indigo-50">
            Book Free Demo
          </button>
          <button onClick={() => navigate("/contact?form=career#contact-form")} className="rounded-lg border border-white px-5 py-3 font-semibold hover:bg-white/10">
            Free Career Consultation
          </button>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-white px-5 py-3 font-semibold hover:bg-white/10">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */
export default function ContactPage() {
  const d = usePageData("contactData", staticD);
  usePageMeta(d.seo || {});
  useSchema([
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Trivoxa Technologies",
      "url": "https://www.trivoxatechnologies.in",
      "description": d.hero.paragraph,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "MSR Mansion, 2nd Cross, Circle, Near Munnekolala Bus Stop, Munnekolala",
        "addressLocality": "Bengaluru",
        "addressRegion": "Karnataka",
        "postalCode": "560037",
        "addressCountry": "IN"
      },
      "contactPoint": INSTITUTE_PHONES.map((phone) => ({
        "@type": "ContactPoint",
        "telephone": phone.value,
        "contactType": "admissions"
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact Trivoxa Technologies",
      "url": "https://www.trivoxatechnologies.in/contact",
      "description": d.hero.paragraph
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivoxatechnologies.in" },
        { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://www.trivoxatechnologies.in/contact" }
      ]
    }
  ]);
  return (
    <div>
      <ContactHero d={d} />
      <ContactMain d={d} />
      <InstituteLocation />
      <ContactFAQs />
      <BottomCTA />
      <Footer />
    </div>
  );
}
