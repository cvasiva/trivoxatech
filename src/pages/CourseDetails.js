import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  FaChevronDown, FaCheck, FaClock, FaDownload, FaLaptop,
  FaCertificate, FaWhatsapp, FaBriefcase, FaUserTie, FaCalendarAlt,
  FaLayerGroup, FaStar, FaLaptopCode, FaJava, FaCss3Alt,
} from "react-icons/fa";
import {
  SiAngular, SiTypescript, SiReact, SiPython, SiSpring,
  SiMongodb, SiExpress, SiNodedotjs, SiDjango, SiDocker, SiKubernetes,
  SiTerraform, SiJenkins, SiMysql, SiPostgresql, SiFigma, SiGoogleanalytics,
  SiGithub, SiGit, SiHtml5, SiBootstrap, SiTailwindcss,
} from "react-icons/si";
import EnrollForm from "../components/EnrollForm";
import CourseArtwork from "../components/CourseArtwork";
import Footer from "../components/Footer";
import staticCourseDetails from "../data/courseDetailsData.json";
import staticCourseData from "../data/courseData.json";
import { buildCourseCatalog, toCourseSlug } from "../utils/courseCatalog";
import useSchema from "../hooks/useSchema";
import usePageData from "../hooks/usePageData";
import usePageMeta from "../hooks/usePageMeta";
import { getCourseSeo } from "../utils/courseSeo";

const toolIcons = {
  Angular: SiAngular, TypeScript: SiTypescript, React: SiReact, "React.js": SiReact,
  Java: FaJava, "Spring Boot": SiSpring, Python: SiPython, Django: SiDjango,
  MongoDB: SiMongodb, "Express.js": SiExpress, "Node.js": SiNodedotjs,
  Docker: SiDocker, Kubernetes: SiKubernetes, Terraform: SiTerraform,
  Jenkins: SiJenkins, MySQL: SiMysql, PostgreSQL: SiPostgresql, Figma: SiFigma,
  "Google Analytics": SiGoogleanalytics, GitHub: SiGithub, Git: SiGit,
  HTML5: SiHtml5, CSS3: FaCss3Alt, Bootstrap: SiBootstrap, "Tailwind CSS": SiTailwindcss,
};

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  const header = document.querySelector("header");
  const nav = document.querySelector('nav[aria-label="Course sections"]');
  const headerOffset = header?.getBoundingClientRect().height || 64;
  const navOffset = nav?.getBoundingClientRect().height || 48;
  const top = section.getBoundingClientRect().top + window.scrollY - headerOffset - navOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

function downloadSyllabus(course) {
  const text = [
    `${course.title} - Course Syllabus`,
    "",
    `Duration: ${course.duration || "To be confirmed"}`,
    `Learning mode: ${(course.trainingModes || []).join(", ") || "To be confirmed"}`,
    "",
    "Modules:",
    ...(course.syllabus || []).map((item, index) => `${index + 1}. ${item}`),
    "",
    "Included:",
    ...(course.includes || []).map((item) => `- ${item}`),
  ].join("\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${toCourseSlug(course.title)}-syllabus.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

function CourseHero({ course, onEnroll, onDemo }) {
  return (
    <section className="overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-indigo-100 px-4 pt-10 sm:px-8 sm:pt-14 lg:px-16 lg:pt-16">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="mb-7 text-xs text-slate-500">
          <Link to="/" className="hover:text-indigo-700">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/courses" className="hover:text-indigo-700">Courses</Link>
          <span className="mx-2">/</span>
          <span className="text-slate-800">{course.title}</span>
        </nav>
        <div className="grid items-center gap-9 pb-10 lg:grid-cols-[1.08fr_0.92fr] lg:pb-12">
          <div>
            <span className="inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-700">
              {course.category || course.subtitle}
            </span>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
              {getCourseSeo(course)?.h1 || course.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              {course.longDesc || course.desc}
            </p>
            {course.rating > 0 && course.reviews > 0 && (
              <div className="mt-5 flex items-center gap-2 text-sm">
                <FaStar className="text-amber-400" />
                <strong>{course.rating}</strong>
                <span className="text-slate-500">({course.reviews.toLocaleString()} reviews)</span>
              </div>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={onEnroll} className="rounded-lg bg-orange-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-700/15 transition hover:bg-orange-700">
                Enroll Now
              </button>
              <button type="button" onClick={onDemo} className="rounded-lg border border-indigo-700 bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">
                Book Free Demo
              </button>
              <button type="button" onClick={() => downloadSyllabus(course)} className="rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-700">
                <FaDownload className="mr-2 inline" /> Download Syllabus
              </button>
            </div>
          </div>
          <div className="rounded-2xl border border-white bg-white p-2.5 shadow-xl shadow-indigo-950/10">
            <CourseArtwork course={course} className="h-[260px] w-full sm:h-[340px]" />
          </div>
        </div>
        <div className="grid grid-cols-2 divide-x divide-y divide-slate-200 overflow-hidden rounded-t-xl border border-b-0 border-slate-200 bg-white sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
          {[
            [FaClock, "Duration", course.duration],
            [FaLayerGroup, "Modules", course.syllabus?.length ? `${course.syllabus.length} modules` : null],
            [FaLaptop, "Skill level", course.level],
            [FaLaptopCode, "Learning mode", course.trainingModes?.join(" / ")],
            [FaBriefcase, "Projects", course.projects?.length ? `${course.projects.length} projects` : null],
          ].filter(([, , value]) => value).map(([Icon, label, value]) => (
            <div key={label} className="flex items-start gap-3 p-4 sm:p-5">
              <Icon className="mt-0.5 shrink-0 text-indigo-600" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
                <p className="mt-1 text-sm font-bold text-slate-800">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionNavigation({ course }) {
  const [active, setActive] = useState("overview");
  const navRef = useRef(null);
  const items = useMemo(() => [
    ["overview", "Overview"], ["curriculum", "Curriculum"], ["projects", "Projects"],
    ["batches", "Batches"], ["career", "Career"], ["trainer", "Trainer"],
    ["reviews", "Reviews"], ["certification", "Certification"], ["faqs", "FAQs"],
  ].filter(([id]) => id !== "batches" || (
    course.batchSchedule && !course.batchSchedule.toLowerCase().includes("proposed")
  ))
    .filter(([id]) => id !== "trainer" || (
      course.trainerInfo && !course.trainerInfo.toLowerCase().includes("trainer profile")
    )), [course.batchSchedule, course.trainerInfo]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-150px 0px -65% 0px", threshold: 0 });
    items.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const nav = navRef.current;
    const activeButton = nav?.querySelector(`[data-section-id="${active}"]`);
    if (!nav || !activeButton) return;
    const navRect = nav.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();
    const left = nav.scrollLeft + buttonRect.left - navRect.left - (nav.clientWidth - buttonRect.width) / 2;
    nav.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Course sections" className="sticky top-[72px] z-40 border-y border-slate-200 bg-white/95 backdrop-blur">
      <div ref={navRef} className="mx-auto flex max-w-7xl overflow-x-auto px-2 sm:px-8 lg:px-16 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map(([id, label]) => (
          <button key={id} data-section-id={id} type="button" onClick={() => { setActive(id); scrollToSection(id); }}
            className={`shrink-0 whitespace-nowrap border-b-2 px-4 py-3 text-xs font-bold transition sm:py-3.5 sm:text-sm ${
              active === id ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-indigo-700"
            }`}>{label}</button>
        ))}
      </div>
    </nav>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-7">
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">{eyebrow}</p>}
      <h2 className="text-2xl font-black tracking-tight text-[#111827] sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">{description}</p>}
    </div>
  );
}

function Overview({ course, onEnroll }) {
  return (
    <section id="overview" className="scroll-mt-36 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <SectionHeading eyebrow="Course overview" title={`Build practical ${course.category || course.subtitle} skills`} description={course.longDesc || course.desc} />
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                ["Who should join", course.eligibility],
                ["Learning objectives", (course.learningObjectives || []).join(". ")],
                ["Training approach", course.methodology],
                ["Career relevance", (course.careerOpportunities || []).length ? `Prepare for roles such as ${(course.careerOpportunities || []).join(", ")}.` : "Build skills and a portfolio relevant to this discipline."],
              ].map(([title, text]) => (
                <article key={title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text || "Details will be confirmed by the course counsellor."}</p>
                </article>
              ))}
            </div>
          </div>
          <EnrollmentSidebar course={course} onEnroll={onEnroll} />
        </div>
      </div>
    </section>
  );
}

function EnrollmentSidebar({ course, onEnroll }) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-36 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
        {course.price && (
          <div className="border-b border-slate-100 pb-5">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Course fee</p>
            <p className="mt-1 text-3xl font-black text-[#111827]">{course.price}</p>
            <p className="mt-1 text-xs text-slate-500">Confirm current payment options with a counsellor.</p>
          </div>
        )}
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-slate-500">Duration</dt><dd className="font-bold text-slate-800">{course.duration || "Confirmed later"}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-slate-500">Mode</dt><dd className="font-bold text-right text-slate-800">{course.trainingModes?.join(" / ") || "Confirmed later"}</dd></div>
        </dl>
        <ul className="mt-5 space-y-2.5 text-sm text-slate-600">
          {(course.includes || []).map((item) => (
            <li key={item} className="flex gap-2"><FaCheck className="mt-1 shrink-0 text-emerald-600" />{item}</li>
          ))}
        </ul>
        <div className="mt-6 grid gap-2.5">
          <button type="button" onClick={onEnroll} className="rounded-lg bg-orange-600 py-3 text-sm font-bold text-white hover:bg-orange-700">Enroll Now</button>
          <Link to="/contact" className="rounded-lg border border-indigo-700 py-3 text-center text-sm font-bold text-indigo-700 hover:bg-indigo-50">Talk to a Counselor</Link>
          <a href={`https://wa.me/916300275894?text=${encodeURIComponent(`Hi, I want details about ${course.title}.`)}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-lg border border-emerald-500 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-50">
            <FaWhatsapp /> WhatsApp Inquiry
          </a>
        </div>
      </div>
    </aside>
  );
}

function LearningAndTools({ course }) {
  return (
    <section className="border-y border-slate-200 bg-[#F8FAFC] px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionHeading eyebrow="What you will learn" title="A structured path from fundamentals to practice" />
            <div className="grid gap-3 sm:grid-cols-2">
              {(course.syllabus || []).map((item) => (
                <div key={item} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700">
                  <FaCheck className="mt-0.5 shrink-0 text-indigo-600" />{item}
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Technology stack" title="Tools used in this course" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {(course.tools || []).map((tool) => {
                const Icon = toolIcons[tool] || FaLaptopCode;
                return (
                  <div key={tool} className="flex min-h-20 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                    <Icon className="shrink-0 text-2xl text-indigo-600" />
                    <span className="text-sm font-bold text-slate-700">{tool}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Curriculum({ course }) {
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (index) => setOpen((previous) => {
    const next = new Set(previous);
    next.has(index) ? next.delete(index) : next.add(index);
    return next;
  });
  const modules = course.syllabus || [];
  return (
    <section id="curriculum" className="scroll-mt-36 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Course curriculum" title="Detailed learning modules" description={`${modules.length} modules covering the published syllabus.`} />
          <div className="mb-7 flex gap-2">
            <button type="button" onClick={() => setOpen(new Set(modules.map((_, i) => i)))} className="rounded-md border border-slate-300 px-3 py-2 text-xs font-bold text-slate-600 hover:border-indigo-400">Expand All</button>
            <button type="button" onClick={() => setOpen(new Set())} className="rounded-md border border-slate-300 px-3 py-2 text-xs font-bold text-slate-600 hover:border-indigo-400">Collapse All</button>
          </div>
        </div>
        <div className="space-y-3">
          {modules.map((module, index) => (
            <article key={module} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <h3>
                <button type="button" aria-expanded={open.has(index)} onClick={() => toggle(index)} className="flex w-full items-center gap-4 p-5 text-left">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-black text-indigo-700">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-bold text-slate-900">{module}</span>
                  <FaChevronDown className={`text-slate-400 transition ${open.has(index) ? "rotate-180" : ""}`} />
                </button>
              </h3>
              {open.has(index) && (
                <div className="border-t border-slate-100 px-5 py-5 pl-[4.75rem] text-sm leading-6 text-slate-600">
                  Guided instruction, hands-on exercises, and practical assignments covering {module.toLowerCase()}.
                </div>
              )}
            </article>
          ))}
        </div>
        <button type="button" onClick={() => downloadSyllabus(course)} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-800">
          <FaDownload /> Download Detailed Syllabus
        </button>
      </div>
    </section>
  );
}

function Projects({ course }) {
  const projects = course.projects || [];
  if (!projects.length) return null;
  return (
    <section id="projects" className="scroll-mt-36 border-y border-slate-200 bg-indigo-50 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Real-world projects" title="Apply learning through course projects" description="Projects listed here are sourced from the published course curriculum." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project} className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
              <div className={`flex h-32 items-end p-5 ${index % 3 === 0 ? "bg-indigo-950" : index % 3 === 1 ? "bg-indigo-800" : "bg-indigo-700"}`}>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">Practical project {index + 1}</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-black text-slate-900">{project}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Build, test, document, and demonstrate this project using the tools and concepts taught in the course.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(course.tools || []).slice(0, 4).map((tool) => (
                    <span key={tool} className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">{tool}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Batches({ course, onEnroll }) {
  const batchText = course.batchSchedule;
  if (!batchText || (/proposed|confirm|not available/i.test(batchText) && !/weekday|weekend/i.test(batchText))) return null;
  return (
    <section id="batches" className="scroll-mt-36 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Upcoming batches" title="Choose a suitable training schedule" />
        <article className="grid items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-[1fr_auto] md:p-7">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700"><FaCalendarAlt /></span>
            <div>
              <h3 className="font-black text-slate-900">{course.duration} training schedule</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{batchText}</p>
              <p className="mt-2 text-xs font-semibold text-slate-500">Mode: {course.trainingModes?.join(" / ") || "Confirm with counsellor"}</p>
            </div>
          </div>
          <button type="button" onClick={onEnroll} className="rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white hover:bg-orange-700">Enroll Now</button>
        </article>
      </div>
    </section>
  );
}

function Career({ course }) {
  const roles = course.careerOpportunities || [];
  if (!roles.length) return null;
  return (
    <section id="career" className="scroll-mt-36 border-y border-slate-200 bg-slate-50 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Career opportunities" title="Relevant career paths" description="These roles represent areas where the skills taught in this course may be relevant. Employment outcomes vary by experience and hiring requirements." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => (
            <article key={role} className="rounded-xl border border-slate-200 bg-white p-5">
              <FaBriefcase className="text-indigo-600" />
              <h3 className="mt-3 font-black text-slate-900">{role}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Build the technical portfolio, interview skills, and fundamentals needed for this role.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trainer({ course }) {
  const trainerText = course.trainerInfo;
  if (!trainerText || /trainer profile|will be shared|no approved/i.test(trainerText)) return null;
  return (
    <section id="trainer" className="scroll-mt-36 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Meet your trainer" title="Approved trainer information" />
        <article className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-4xl text-indigo-700"><FaUserTie /></div>
          <p className="text-sm leading-7 text-slate-600">{trainerText}</p>
        </article>
      </div>
    </section>
  );
}

function Placement({ onEnroll }) {
  return (
    <section className="bg-[#1E1B4B] px-4 py-14 text-white sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <SectionHeading eyebrow="Placement assistance" title="Prepare for Your Next Career Opportunity" description="Practical career support is available to help you present your skills clearly and prepare for interviews." />
          <div className="grid gap-3 sm:grid-cols-2">
            {["Technical interview preparation", "Mock interviews", "Resume writing and editing", "Naukri profile optimization", "LinkedIn profile optimization", "Career counseling", "Relevant job opportunity guidance"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-indigo-100"><FaCheck className="text-orange-400" />{item}</div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Link to="/placements/assistance" className="rounded-lg border border-white/30 px-5 py-3 text-center text-sm font-bold hover:bg-white/10">View Learner Support</Link>
          <button type="button" onClick={onEnroll} className="rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white hover:bg-orange-700">Request Placement Assistance</button>
        </div>
      </div>
    </section>
  );
}

function Reviews({ course }) {
  const reviews = course.testimonials || [];
  return (
    <section id="reviews" className="scroll-mt-36 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Student feedback" title="Learner reviews" description={reviews.length ? "General learner feedback is shown when a course-specific review is not available." : "No verified course-specific reviews are currently published."} />
        {reviews.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 6).map((review, index) => (
              <article key={`${review.name}-${index}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm leading-7 text-slate-600">"{review.text}"</p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="font-bold text-slate-900">{review.name}</p>
                  {review.role && <p className="mt-1 text-xs text-slate-500">{review.role}</p>}
                  {review.source && <p className="mt-1 text-xs text-slate-400">Source: {review.source}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Certificate() {
  return (
    <section id="certification" className="scroll-mt-36 border-y border-slate-200 bg-[#EEF2FF] px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm lg:grid-cols-[1fr_280px] lg:p-10">
        <div>
          <SectionHeading eyebrow="Course completion certificate" title="Earn Your Trivoxa Technologies Course Completion Certificate" description="Complete your training and required practical assessments to receive a course completion certificate from Trivoxa Technologies, subject to the institute's certification policy." />
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-lg border border-indigo-700 px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"><FaCertificate /> Request Certificate Information</Link>
        </div>
        <div className="flex min-h-44 flex-col items-center justify-center rounded-xl border-8 border-double border-indigo-200 bg-white p-5 text-center">
          <FaCertificate className="text-5xl text-indigo-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-slate-500">Course Completion</p>
          <p className="mt-1 text-lg font-black text-[#1E1B4B]">Trivoxa Technologies</p>
          <p className="mt-2 text-xs text-slate-400">Authorized sample only</p>
        </div>
      </div>
    </section>
  );
}

function FAQ({ course }) {
  const [open, setOpen] = useState(0);
  const supplied = course.faqs || [];
  const defaults = [
    ["Is prior experience required?", course.eligibility || "Entry requirements vary by course and are confirmed before enrollment."],
    ["What is the course duration?", course.duration ? `The published duration is ${course.duration}.` : "Course duration is confirmed by the course counsellor."],
    ["Are online and classroom classes available?", `Available learning modes: ${(course.trainingModes || ["confirm with counsellor"]).join(", ")}.`],
    ["Are practical projects included?", course.projects?.length ? `The course includes: ${course.projects.join(", ")}.` : "Practical work is included according to the published syllabus."],
    ["Is a free demo available?", "Yes. A counsellor can arrange a free demo before enrollment."],
    ["Does the course include interview preparation?", course.interviewPreparation?.join(". ") || "Career guidance and interview preparation can be discussed with a counsellor."],
    ["How much does the course cost?", course.price ? `The published fee is ${course.price}. Confirm current payment options with a counsellor.` : "Course fee and payment options are confirmed by the course counsellor."],
    ["What certificate will I receive?", course.certification || "Certificate eligibility is subject to course completion and institute policy."],
  ];
  const questions = supplied.length ? supplied.map((item) => {
    const question = typeof item === "string" ? item : item.question;
    const answer = typeof item === "object" && item.answer ? item.answer : `${course.title} details: ${course.desc} Confirm the next batch and any specific requirement with a course counsellor.`;
    return [question, answer];
  }) : defaults;

  return (
    <section id="faqs" className="scroll-mt-36 bg-slate-50 px-4 py-14 sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Frequently asked questions" title="Course FAQs" />
        <div className="space-y-3">
          {questions.map(([question, answer], index) => (
            <article key={question} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <h3>
                <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-slate-900">
                  {question}<FaChevronDown className={`shrink-0 text-slate-400 transition ${open === index ? "rotate-180" : ""}`} />
                </button>
              </h3>
              {open === index && <div className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600">{answer}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA({ course, onEnroll }) {
  return (
    <section className="bg-[#1E1B4B] px-4 py-14 text-center text-white sm:px-8 lg:px-16 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-black sm:text-4xl">Ready to Start Your Learning Journey?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-indigo-100 sm:text-base">Speak with our course counselors, explore the curriculum and attend a free demo before choosing your training program.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onEnroll} className="rounded-lg bg-orange-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-orange-700">Enroll Now</button>
          <button type="button" onClick={onEnroll} className="rounded-lg border border-white/70 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10">Book Free Demo</button>
          <Link to="/contact" className="rounded-lg bg-white px-6 py-3.5 text-sm font-bold text-indigo-900 hover:bg-indigo-50">Talk to an Expert</Link>
        </div>
      </div>
    </section>
  );
}

function MobileEnrollmentBar({ course, onEnroll }) {
  return (
    <div id="course-mobile-enroll" className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white p-3 shadow-[0_-8px_30px_rgba(15,23,42,0.12)] lg:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="min-w-0 flex-1">
          {course.price && <p className="text-xs text-slate-500">Course fee</p>}
          <p className="truncate text-sm font-black text-slate-900">{course.price || course.duration}</p>
        </div>
        <button type="button" onClick={onEnroll} className="rounded-lg bg-orange-600 px-5 py-3 text-sm font-bold text-white hover:bg-orange-700">Enroll Now</button>
      </div>
    </div>
  );
}

export default function CoursePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const d = usePageData("courseDetailsData", staticCourseDetails);
  const courseDataLive = usePageData("courseData", { courses: staticCourseData.courses });
  const allCourses = useMemo(
    () => buildCourseCatalog(courseDataLive?.courses || staticCourseData.courses),
    [courseDataLive],
  );
  const course = allCourses.find((item) => (item.slug || toCourseSlug(item.title)) === slug);
  const [showEnroll, setShowEnroll] = useState(searchParams.get("enroll") === "1");
  const courseSeo = getCourseSeo(course);

  usePageMeta({
    title: courseSeo?.title || d.seo?.title,
    description: courseSeo?.description || d.seo?.description,
    keywords: courseSeo?.keywords || d.seo?.keywords || "",
    ogTitle: courseSeo?.title || d.seo?.ogTitle,
    ogDescription: courseSeo?.description || d.seo?.ogDescription,
    ogImage: course?.img || d.seo?.ogImage || "",
    canonical: course ? `https://www.trivoxatechnologies.in/courses/${course.slug}` : d.seo?.canonical,
  });

  useSchema(course ? [
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: course.title,
      description: course.longDesc || course.desc,
      url: `https://www.trivoxatechnologies.in/courses/${course.slug}`,
      image: course.img,
      provider: { "@type": "Organization", name: "Trivoxa Technologies", url: "https://www.trivoxatechnologies.in" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.trivoxatechnologies.in" },
        { "@type": "ListItem", position: 2, name: "Courses", item: "https://www.trivoxatechnologies.in/courses" },
        { "@type": "ListItem", position: 3, name: course.title, item: `https://www.trivoxatechnologies.in/courses/${course.slug}` },
      ],
    },
  ] : []);

  if (!course) {
    return (
      <div className="px-4 py-32 text-center">
        <h1 className="text-2xl font-black text-slate-900">Course not found</h1>
        <button type="button" onClick={() => navigate("/courses")} className="mt-5 rounded-lg bg-indigo-700 px-5 py-3 text-sm font-bold text-white">
          Back to Courses
        </button>
      </div>
    );
  }

  const openEnroll = () => setShowEnroll(true);

  return (
    <div className="pb-16 lg:pb-0">
      <CourseHero course={course} onEnroll={openEnroll} onDemo={openEnroll} />
      <SectionNavigation course={course} />
      <Overview course={course} onEnroll={openEnroll} />
      <LearningAndTools course={course} />
      <Curriculum course={course} />
      <Projects course={course} />
      <Batches course={course} onEnroll={openEnroll} />
      <Career course={course} />
      <Trainer course={course} />
      <Placement onEnroll={openEnroll} />
      <Reviews course={course} />
      <Certificate />
      <FAQ course={course} />
      <CTA course={course} onEnroll={openEnroll} />
      <MobileEnrollmentBar course={course} onEnroll={openEnroll} />
      <Footer />
      {showEnroll && <EnrollForm courseName={course.title} onClose={() => setShowEnroll(false)} />}
    </div>
  );
}
