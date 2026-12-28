import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaCheckCircle, FaBriefcase, FaArrowRight, FaCode, FaTimes } from "react-icons/fa";
import Footer from "../components/Footer";
import PlacementCard from "../components/PlacementCard";
import { placementRecords } from "../data/placementRecords";
import usePageMeta from "../hooks/usePageMeta";
import { api } from "../utils/api";
import logo from "../images/trivoxalogo.png";

export function PlacedStudentsPage() {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const closeButtonRef = useRef(null);
  const activeTriggerRef = useRef(null);

  usePageMeta({
    title: "Placed Learners | Trivoxa Technologies",
    description: "Explore verified career journeys and placement records of Trivoxa learners.",
  });

  useEffect(() => {
    if (!selectedCandidate) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedCandidate(null);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      activeTriggerRef.current?.focus();
    };
  }, [selectedCandidate]);

  return (
    <main>
      <section className="bg-gradient-to-br from-indigo-50 via-white to-slate-50 py-14 sm:py-20">
        <div className="page-container max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Our Learners. Their Achievements.</p>
          <h1 className="mt-3 text-4xl font-extrabold text-slate-950 sm:text-5xl">Meet Our Successfully Placed Learners</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
            From technical learning to professional career growth, discover the achievements of learners who trained at Trivoxa Technologies.
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-6 text-slate-500">
            Our industry-oriented training programs help freshers, working professionals and career switchers strengthen their technical knowledge and prepare for career opportunities.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="page-container">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {placementRecords.map((candidate) => (
              <PlacementCard
                key={candidate.slug}
                candidate={candidate}
                onOpen={(record, trigger) => {
                  activeTriggerRef.current = trigger;
                  setSelectedCandidate(record);
                }}
              />
            ))}
          </div>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-600 bg-white px-6 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">Book Free Demo</Link>
            <Link to="/placements/assistance" className="inline-flex items-center justify-center gap-2 rounded-lg border border-indigo-200 px-6 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">
              Get Placement Assistance <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
      {selectedCandidate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/75 p-4 sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedCandidate(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="learner-story-name"
            aria-describedby="learner-story-copy"
            className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl md:grid-cols-2"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedCandidate(null)}
              aria-label="Close learner story popup"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <FaTimes />
            </button>
            <div className="flex min-h-[360px] flex-col items-center justify-between bg-gradient-to-br from-indigo-50 via-white to-orange-50 p-7 text-center sm:p-10">
              <img src={logo} alt="Trivoxa Technologies" className="h-12 w-auto object-contain" />
              <div>
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-indigo-600 text-4xl font-extrabold text-white shadow-lg">
                  {selectedCandidate.name[0]}
                </div>
                <h2 id="learner-story-name" className="mt-4 text-2xl font-extrabold text-slate-950">{selectedCandidate.name}</h2>
                <p className="mt-2 text-sm font-semibold text-slate-700">{selectedCandidate.designation}</p>
              </div>
              <div className="rounded-xl bg-white px-6 py-3 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wide text-indigo-600">Annual Salary Package</p>
                <p className="mt-1 text-2xl font-extrabold text-indigo-950">₹{selectedCandidate.salaryLpa} LPA</p>
              </div>
            </div>
            <div className="flex min-h-[360px] flex-col justify-center p-7 sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Trivoxa Technologies</p>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-950">Learner Success Story</h3>
              <p id="learner-story-copy" className="mt-4 text-sm leading-7 text-slate-600">{selectedCandidate.story}</p>
              <div className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                <p><span className="font-semibold text-slate-800">Course:</span> {selectedCandidate.course}</p>
                <p><span className="font-semibold text-slate-800">Experience:</span> {selectedCandidate.experience}</p>
                {selectedCandidate.location && <p><span className="font-semibold text-slate-800">Location:</span> {selectedCandidate.location}</p>}
              </div>
              <h4 className="mt-5 text-xs font-bold uppercase tracking-wide text-slate-500">Key Technical Skills</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedCandidate.skills.map((skill) => (
                  <span key={skill} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                    <FaCode aria-hidden="true" className="text-indigo-600" />{skill}
                  </span>
                ))}
              </div>
              <Link
                to={`/placements/placed-students/${selectedCandidate.slug}`}
                onClick={() => setSelectedCandidate(null)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
              >
                View Full Success Story <FaArrowRight />
              </Link>
            </div>
          </section>
        </div>
      )}
      <Footer />
    </main>
  );
}

export function StudentStoryPage() {
  const { slug } = useParams();
  const candidate = placementRecords.find((record) => record.slug === slug);
  usePageMeta({
    title: candidate ? `${candidate.name} | Learner Success Story | Trivoxa Technologies` : "Student Story | Trivoxa Technologies",
    description: candidate?.story || "Learner success story from Trivoxa Technologies.",
  });

  if (!candidate) {
    return (
      <main className="min-h-[55vh] px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-slate-950">Story not found</h1>
        <Link to="/placements/placed-students" className="mt-5 inline-block font-bold text-indigo-600">Browse placed learners</Link>
      </main>
    );
  }

  return (
    <main>
      <section className="bg-gradient-to-br from-indigo-50 via-white to-slate-50 py-14 sm:py-20">
        <div className="page-container grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-indigo-600 text-4xl font-extrabold text-white shadow-xl md:mx-0">
            {candidate.name[0]}
          </div>
          <div className="text-center md:text-left">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Trivoxa Learner Story</p>
            <h1 className="mt-2 text-4xl font-extrabold text-slate-950 sm:text-5xl">{candidate.name}</h1>
            <p className="mt-3 text-lg font-semibold text-slate-700">{candidate.designation}</p>
            <p className="mt-2 text-sm text-slate-500">
              {candidate.experience}{candidate.location ? ` · ${candidate.location}` : ""}
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="page-container grid gap-8 lg:grid-cols-[1fr_0.7fr]">
          <article>
            <p className="text-sm font-bold uppercase tracking-wide text-indigo-600">{candidate.course}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-950">Career Journey</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">{candidate.story}</p>
            <h3 className="mt-8 text-lg font-extrabold text-slate-950">Key Technical Skills</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {candidate.skills.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">
                  <FaCode aria-hidden="true" className="text-indigo-600" />{skill}
                </span>
              ))}
            </div>
          </article>
          <aside className="h-fit rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">Annual Salary Package</p>
            <p className="mt-2 text-4xl font-extrabold text-indigo-950">₹{candidate.salaryLpa} LPA</p>
            <p className="mt-2 text-sm text-slate-600">{candidate.designation}</p>
            <p className="mt-4 border-t border-indigo-100 pt-4 text-sm text-slate-600">Course: {candidate.course}</p>
          </aside>
        </div>
      </section>
      <section className="bg-slate-50 py-10">
        <div className="page-container flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/placements/placed-students" className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-center text-sm font-bold text-slate-700">View All Learners</Link>
          <Link to="/placements/assistance" className="rounded-lg bg-orange-700 px-6 py-3 text-center text-sm font-bold text-white hover:bg-orange-800">Get Placement Assistance</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function PlacementAssistancePage() {
  usePageMeta({
    title: "Placement Assistance | Trivoxa Technologies",
    description: "Career assessment, interview preparation, resumes and job search guidance.",
  });
  const navigate = useNavigate();
  const [candidateType, setCandidateType] = useState("Fresher");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const services = [
    "Candidate career assessment",
    "Technical skill gap analysis",
    "Personalized learning roadmap",
    "Resume and profile preparation",
    "Naukri and LinkedIn optimization",
    "Technical and mock interviews",
    "Communication and soft skills",
    "Job search and interview feedback",
  ];

  const submit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setLoading(true);
    setError("");
    try {
      await api.submitContact({
        name: data.get("name"),
        email: data.get("email"),
        phone: data.get("phone"),
        interest: `Placement Assistance - ${candidateType}`,
        message: `Preferred technology: ${data.get("technology") || "Not specified"}\nCurrent city: ${data.get("city") || "Not specified"}\nCandidate type: ${candidateType}\nExperience: ${data.get("experience") || "N/A"}\nCurrent role: ${data.get("role") || "N/A"}\nTarget role: ${data.get("targetRole") || "Not specified"}\nAdditional: ${data.get("message") || "None"}`,
      });
      setSubmitted(true);
    } catch (submitError) {
          setError(submitError?.message || "Unable to submit your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className="bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-950 py-14 text-white sm:py-20">
        <div className="page-container grid items-center gap-10 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">Placement Assistance</p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">Your Career Journey Starts Here</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-indigo-100">
              Whether you are a fresher, graduate, career switcher or experienced professional, our team helps you identify the right learning and preparation path.
            </p>
            <button onClick={() => document.getElementById("assistance-form")?.scrollIntoView({ behavior: "smooth" })} className="mt-7 rounded-lg bg-orange-700 px-6 py-3 text-sm font-bold text-white hover:bg-orange-800">
              Request Placement Assistance
            </button>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="font-bold">Career support services</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {services.map((service) => (
                <p key={service} className="flex items-start gap-2 text-sm text-indigo-100">
                  <FaCheckCircle className="mt-1 shrink-0 text-indigo-300" />{service}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="assistance-form" className="section-pad bg-slate-50">
        <div className="page-container grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-6">
            <FaBriefcase className="text-3xl text-indigo-600" />
            <h2 className="mt-4 text-xl font-extrabold text-slate-950">Request Career Support</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Training and placement assistance do not guarantee employment, salary or interview selection. Outcomes depend on individual skills, market conditions and interview performance.
            </p>
          </aside>

          {submitted ? (
            <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
              <FaCheckCircle className="mx-auto text-4xl text-green-600" />
              <h2 className="mt-4 text-2xl font-bold text-slate-950">Request recorded</h2>
              <p className="mt-2 text-sm text-slate-600">A Trivoxa career advisor can help you with the next step.</p>
              <button onClick={() => navigate("/contact")} className="mt-5 rounded-lg border border-green-300 bg-white px-5 py-2.5 text-sm font-bold text-green-700">Contact the Team</button>
            </div>
          ) : (
            <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold text-slate-700">Full name<input required name="name" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                <label className="text-sm font-semibold text-slate-700">Mobile number<input required name="phone" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                <label className="text-sm font-semibold text-slate-700">Email address<input required type="email" name="email" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                <label className="text-sm font-semibold text-slate-700">Current city<input name="city" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Candidate type
                  <select value={candidateType} onChange={(event) => setCandidateType(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5">
                    <option>Fresher</option><option>Experienced</option><option>Career Switcher</option><option>Career Gap</option>
                  </select>
                </label>
                {candidateType !== "Fresher" && (
                  <>
                    <label className="text-sm font-semibold text-slate-700">Total experience<input name="experience" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                    <label className="text-sm font-semibold text-slate-700">Current role<input name="role" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                  </>
                )}
                <label className="text-sm font-semibold text-slate-700">Preferred technology
                  <select name="technology" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5">
                    <option>Full Stack Development</option><option>Java Full Stack</option><option>Python Full Stack</option><option>Playwright Automation</option><option>Cloud &amp; DevOps</option>
                  </select>
                </label>
                <label className="text-sm font-semibold text-slate-700">Target job role<input name="targetRole" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Additional message<textarea name="message" rows="4" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
                <label className="flex items-start gap-2 text-xs text-slate-600 sm:col-span-2">
                  <input required type="checkbox" className="mt-0.5" />
                  I consent to Trivoxa Technologies using these details to respond to my career assistance request.
                </label>
              </div>
              <button type="submit" disabled={loading} className="mt-5 w-full rounded-lg bg-orange-700 py-3 text-sm font-bold text-white hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Submitting..." : "Request Placement Assistance"}
              </button>
            </form>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
