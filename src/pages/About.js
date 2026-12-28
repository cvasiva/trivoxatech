import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowRight, FaBookOpen, FaBriefcase, FaBullseye,
  FaCode, FaComments, FaCompass, FaGraduationCap, FaLaptop,
  FaLightbulb, FaProjectDiagram, FaShieldAlt, FaStar, FaUsers,
} from "react-icons/fa";
import Footer from "../components/Footer";
import courseHubData from "../data/courseHubData.json";
import learningEnvironmentImage from "../images/infoclass.jpg";
import useSchema from "../hooks/useSchema";
import usePageMeta from "../hooks/usePageMeta";

const catalogCourses = courseHubData.courses;
const getCourseTools = (predicate) => Array.from(new Set(
  catalogCourses
    .filter(predicate)
    .flatMap((course) => course.tools || [])
));
const isDatabaseTool = (tool) => /^(MongoDB|MySQL|PostgreSQL|SQL Server|SQL)$/i.test(tool);

const technologyGroups = [
  {
    title: "Full Stack Development",
    tools: getCourseTools((course) => ["Full Stack Development", "Frontend Development"].includes(course.category))
      .filter((tool) => !isDatabaseTool(tool)),
  },
  { title: "Databases", tools: getCourseTools((course) => true).filter(isDatabaseTool) },
  {
    title: "Testing & Automation",
    tools: getCourseTools((course) => course.category === "Automation Testing"),
  },
  {
    title: "Cloud & DevOps",
    tools: getCourseTools((course) => course.category === "Cloud Computing" && !course.slug.includes("data-engineering")),
  },
  {
    title: "AI & Data Engineering",
    tools: getCourseTools((course) => course.category === "AI & Generative AI" || course.slug.includes("data-engineering")),
  },
  {
    title: "Enterprise Technologies",
    tools: getCourseTools((course) => course.category === "ServiceNow"),
  },
  {
    title: "Design & Marketing",
    tools: getCourseTools((course) => ["UI/UX Design", "Digital Marketing"].includes(course.category)),
  },
].filter((group) => group.tools.length > 0);

const learningSteps = [
  ["Career Counseling", "Understand learner goals and select a suitable technology path."],
  ["Strong Fundamentals", "Build a clear understanding of essential technical concepts."],
  ["Practical Learning", "Work through coding exercises, labs and hands-on assignments."],
  ["Real-World Projects", "Develop applications based on realistic project requirements."],
  ["Interview Preparation", "Practice technical discussions, coding challenges and mock interviews."],
  ["Career Assistance", "Get guidance for professional profiles and career opportunities."],
];

const values = [
  [FaBookOpen, "Quality Education", "Deliver meaningful, structured and practical learning."],
  [FaShieldAlt, "Integrity", "Keep training and career-service information transparent."],
  [FaUsers, "Student-Centric Learning", "Support different backgrounds, goals and learning needs."],
  [FaLightbulb, "Continuous Improvement", "Adapt learning to changing technologies and industry needs."],
  [FaStar, "Professional Growth", "Encourage ongoing skill development and confidence."],
];

const whyTrivoxa = [
  [FaGraduationCap, "Experienced Technical Mentors", "Learn with guidance from practitioners across technology domains."],
  [FaBookOpen, "Structured Curriculum", "Progress from core concepts to applied learning in a guided sequence."],
  [FaProjectDiagram, "Practical Project Experience", "Reinforce concepts through assignments and real-world project work."],
  [FaComments, "Personalized Mentoring", "Get guidance and doubt-clearing support during your learning journey."],
  [FaLaptop, "Flexible Learning Options", "Choose online or classroom options where available for your course."],
  [FaBriefcase, "Interview and Career Preparation", "Prepare through interview practice and professional career guidance."],
];

function PageHero() {
  const navigate = useNavigate();
  return (
    <section className="bg-gradient-to-br from-orange-50 via-white to-indigo-50 py-14 sm:py-20">
      <div className="page-container grid items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="inline-flex rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">
            About Trivoxa Technologies
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-950 sm:text-5xl">
            Building Skills. <span className="text-orange-600">Empowering Careers.</span> Transforming Futures.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
            We help students, fresh graduates and working professionals develop industry-relevant technical skills through practical training, mentorship and personalized career guidance.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => navigate("/courses")} className="rounded-lg bg-orange-700 px-6 py-3 text-sm font-bold text-white hover:bg-orange-800">
              Explore Courses
            </button>
            <button onClick={() => navigate("/contact")} className="rounded-lg border border-indigo-600 bg-white px-6 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">
              Book Free Career Consultation
            </button>
          </div>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-white shadow-xl">
          <img
            src={learningEnvironmentImage}
            alt="Illustrative scene of learners collaborating in a technology class"
            className="h-[280px] w-full object-cover sm:h-[380px]"
            loading="lazy"
          />
          <figcaption className="bg-white px-4 py-3 text-xs text-slate-500">
            Illustrative learning environment; this is not a photograph of a Trivoxa facility.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    [FaGraduationCap, "Industry-Oriented IT Training", "Structured courses centered on relevant technical skills."],
    [FaUsers, "Experienced Technical Mentors", "Guidance and support throughout the learning process."],
    [FaCode, "Hands-on Practical Projects", "Apply concepts through exercises, assignments and projects."],
    [FaBriefcase, "Personalized Career Assistance", "Career guidance, resume help and interview preparation."],
  ];
  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="page-container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([Icon, title, description]) => (
          <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon /></span>
            <h2 className="mt-4 font-bold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="page-container grid items-center gap-10 lg:grid-cols-2">
        <div className="order-2 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:order-1">
          <img src={learningEnvironmentImage} alt="Illustrative collaborative technology learning environment" className="h-72 w-full object-cover sm:h-96" loading="lazy" />
          <p className="px-4 py-3 text-xs text-slate-500">Illustrative learning image, not a representation of Trivoxa premises.</p>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Who We Are</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">Your Trusted Partner in Technology Learning and Career Growth</h2>
          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            At Trivoxa Technologies, we believe successful technology careers begin with strong fundamentals, practical knowledge and continuous learning.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Our programs serve students, fresh graduates, experienced IT professionals and people planning to transition into new technology domains. We combine structured learning, practical assignments, projects, technical mentoring and interview preparation to help learners build confidence and relevant professional skills.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Our focus is not just course completion, but meaningful learning and long-term career development.
          </p>
        </div>
      </div>
    </section>
  );
}

function MissionVision() {
  return (
    <section className="section-pad bg-white">
      <div className="page-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Our Purpose</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">Mission &amp; Vision</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-7 sm:p-8">
            <FaBullseye className="text-3xl text-indigo-600" />
            <h3 className="mt-4 text-xl font-extrabold text-slate-950">Our Mission</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              To make quality technology education accessible through practical training, relevant curriculum, expert mentorship and personalized career development services.
            </p>
          </article>
          <article className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-7 sm:p-8">
            <FaCompass className="text-3xl text-indigo-700" />
            <h3 className="mt-4 text-xl font-extrabold text-slate-950">Our Vision</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              To be a trusted technology learning and career development platform that helps people build meaningful careers, adapt to emerging technologies and grow professionally.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function WhatWeDo() {
  const services = [
    [FaGraduationCap, "IT Course Training", "Learn in-demand technologies through structured courses, hands-on exercises and practical projects.", "/courses", "Explore Courses"],
    [FaBriefcase, "Placement Assistance", "Get career guidance, interview preparation, resume improvement and relevant job opportunity assistance.", "/placements/assistance", "Explore Placement Assistance"],
    [FaCode, "Professional Work Support", "Get technical mentoring for development challenges, debugging, architecture, APIs and automation.", "/work-support/mern-full-stack", "Explore Work Support"],
    [FaComments, "Career Development Services", "Strengthen your professional profile through interview preparation, resume and profile guidance.", "/career-assistance/counseling", "Explore Career Assistance"],
  ];
  return (
    <section className="section-pad bg-slate-50">
      <div className="page-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">What We Do</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">Supporting Every Stage of Your Career Journey</h2>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([Icon, title, description, href, action]) => (
            <article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon /></span>
              <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{description}</p>
              <Link to={href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800">{action}<FaArrowRight /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrainingApproach() {
  return (
    <section className="section-pad bg-white">
      <div className="page-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Our Training Philosophy</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">Learn by Doing, Grow by Practicing</h2>
          <p className="mt-3 text-slate-600">Our learning approach emphasizes technical understanding, practical implementation and professional development.</p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningSteps.map(([title, description], index) => (
            <article key={title} className="rounded-2xl border border-slate-200 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{index + 1}</span>
              <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechnologiesWeTeach() {
  return (
    <section className="section-pad bg-indigo-950 text-white">
      <div className="page-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">Technologies We Teach</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Learn Technologies That Power Modern Businesses</h2>
          <p className="mt-3 text-sm text-indigo-100">Shown technologies are sourced from the current course catalog; these are taught technologies, not partnership or certification claims.</p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((group) => (
            <article key={group.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-bold text-white">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.tools.map((technology) => (
                  <span key={technology} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-slate-800">
                    <FaCode aria-hidden="true" className="text-indigo-600" />{technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseTrivoxa() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="page-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Why Choose Trivoxa?</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">A Learning Experience Built Around Your Goals</h2>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyTrivoxa.map(([Icon, title, description]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <Icon className="text-2xl text-indigo-600" />
              <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoreValues() {
  return (
    <section className="section-pad bg-slate-50">
      <div className="page-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Our Core Values</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">What Drives Us</h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(([Icon, title, description]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5">
              <Icon className="text-2xl text-indigo-600" />
              <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LearningEnvironment() {
  const modes = Array.from(new Set(catalogCourses.flatMap((course) => course.trainingModes || [])));
  return (
    <section className="section-pad bg-white">
      <div className="page-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Our Learning Environment</p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-950 sm:text-4xl">Designed for Practical Learning</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">Course delivery options and learning activities vary by program and batch. Confirm current availability with a course advisor.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            [FaLaptop, `Available modes: ${modes.join(", ")}`, "Check the selected course and batch for current mode availability."],
            [FaUsers, "Interactive instructor-led sessions", "Learn with guided explanations and question time."],
            [FaCode, "Practical coding exercises", "Apply technical concepts with structured practice."],
            [FaProjectDiagram, "Collaborative project learning", "Build understanding through project activities and reviews."],
          ].map(([Icon, title, description]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <Icon className="text-xl text-indigo-600" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const navigate = useNavigate();
  return (
    <section className="bg-indigo-950 py-14 text-white sm:py-16">
      <div className="page-container text-center">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">Start Learning</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-extrabold sm:text-4xl">Ready to Take the Next Step in Your IT Career?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-indigo-100">
          Whether you are starting your technology journey, upgrading your skills or preparing for your next career opportunity, our team can help you discover a suitable learning path.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <button onClick={() => navigate("/contact")} className="rounded-lg bg-white px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50">Book Free Demo</button>
          <button onClick={() => navigate("/courses")} className="rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Explore All Courses</button>
          <button onClick={() => navigate("/placements/assistance")} className="rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">Talk to a Career Counselor</button>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  usePageMeta({
    title: "About Us | Trivoxa Technologies – IT Training & Career Development",
    description: "Learn about Trivoxa Technologies, practical IT training programs, placement assistance, technical work support and career development.",
    keywords: "Trivoxa Technologies, IT training, career development, placement assistance, technical mentoring",
  });
  useSchema([
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Trivoxa Technologies",
      url: "https://trivoxatechnologies.in/about",
      description: "Professional IT training, practical learning and career development services.",
    },
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Trivoxa Technologies",
      url: "https://trivoxatechnologies.in/",
      description: "IT training, practical projects, technical mentoring and career assistance.",
    },
  ]);

  return (
    <main>
      <PageHero />
      <Highlights />
      <WhoWeAre />
      <MissionVision />
      <WhatWeDo />
      <TrainingApproach />
      <TechnologiesWeTeach />
      <WhyChooseTrivoxa />
      <CoreValues />
      <LearningEnvironment />
      <FinalCTA />
      <Footer />
    </main>
  );
}
