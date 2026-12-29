import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaCheckCircle, FaWhatsapp } from "react-icons/fa";
import Footer from "../components/Footer";
import staticRouteSeo from "../data/staticRouteSeo.json";
import usePageMeta from "../hooks/usePageMeta";

const workSupport = {
  "java-full-stack": { title: "Java Full Stack Work Support", technologies: ["Java", "Spring Boot", "React", "REST APIs", "SQL"] },
  "python-full-stack": { title: "Python Full Stack Work Support", technologies: ["Python", "Django", "FastAPI", "React", "SQL"] },
  "mern-full-stack": { title: "MERN Full Stack Work Support", technologies: ["MongoDB", "Express", "React", "Node.js"] },
  "mean-full-stack": { title: "MEAN Full Stack Work Support", technologies: ["MongoDB", "Express", "Angular", "Node.js"] },
  playwright: { title: "Playwright Automation Work Support", technologies: ["Playwright", "JavaScript", "TypeScript", "API Testing", "CI/CD"] },
};

const careerSupport = {
  counseling: { title: "Career Counseling", intro: "Define a realistic technology roadmap based on your background, interests and career goals." },
  "interview-preparation": { title: "Interview Preparation", intro: "Prepare for technical discussions, scenario questions and structured interview communication." },
  "mock-interviews": { title: "Mock Interviews", intro: "Practice interviews and receive actionable feedback on technical answers and delivery." },
  "resume-writing": { title: "Professional Resume Writing", intro: "Present genuine skills, experience, projects and achievements with a clear ATS-friendly format." },
  "naukri-optimization": { title: "Naukri Profile Optimization", intro: "Improve your profile headlines, skills, summaries and job search keywords." },
  "linkedin-optimization": { title: "LinkedIn Profile Optimization", intro: "Create a stronger professional presence with an effective headline, summary and experience." },
};

export function WorkSupportPage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const service = workSupport[type];
  const route = `/work-support/${type}`;
  usePageMeta(staticRouteSeo[route] || {
    title: service ? `${service.title} | Trivoxa Technologies` : "Work Support | Trivoxa Technologies",
    description: service ? `Technical mentoring and guidance for ${service.title}.` : "Technical work support services.",
  });

  if (!service) return <NotFound />;

  return (
    <main>
      <ServiceHero
        eyebrow="Technical Work Support"
        title={service.title}
        description="Get authorized technical mentoring and guidance for development challenges while protecting employer confidentiality and intellectual property."
        onAction={() => navigate("/contact")}
      />
      <section className="section-pad bg-white">
        <div className="page-container grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950">Supported technologies</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {service.technologies.map((technology) => <span key={technology} className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">{technology}</span>)}
            </div>
            <h2 className="mt-8 text-2xl font-extrabold text-slate-950">Common support areas</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {["Code review and debugging", "Application architecture concepts", "API integration guidance", "Framework and tool explanations", "Problem-solving sessions"].map((item) => (
                <li key={item} className="flex items-start gap-2"><FaCheckCircle className="mt-1 shrink-0 text-indigo-600" />{item}</li>
              ))}
            </ul>
          </div>
          <ConsultationCard title="Consult a Technical Expert" interest={service.title} />
        </div>
      </section>
      <Footer />
    </main>
  );
}

export function CareerServicePage() {
  const { type } = useParams();
  const navigate = useNavigate();
  const service = careerSupport[type];
  const route = `/career-assistance/${type}`;
  usePageMeta(staticRouteSeo[route] || {
    title: service ? `${service.title} | Trivoxa Technologies` : "Career Assistance | Trivoxa Technologies",
  });
  if (!service) return <NotFound />;

  return (
    <main>
      <ServiceHero eyebrow="Career Assistance" title={service.title} description={service.intro} onAction={() => navigate("/contact")} />
      <section className="section-pad bg-white">
        <div className="page-container grid gap-8 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-950">How the service works</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {["Career assessment", "Personalized guidance", "Practice and review"].map((step, index) => (
                <article key={step} className="rounded-2xl border border-slate-200 p-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{index + 1}</span>
                  <h3 className="mt-4 font-bold text-slate-900">{step}</h3>
                </article>
              ))}
            </div>
            <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              Career services provide preparation and guidance. They do not guarantee jobs, interview selection or a specific salary.
            </p>
          </div>
          <ConsultationCard title={`Enquire about ${service.title}`} interest={service.title} />
        </div>
      </section>
      <Footer />
    </main>
  );
}

function ServiceHero({ eyebrow, title, description, onAction }) {
  return (
    <section className="bg-indigo-950 py-14 text-white sm:py-20">
      <div className="page-container max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-indigo-100">{description}</p>
        <button onClick={onAction} className="mt-7 rounded-lg bg-indigo-700 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-800">Request a Consultation</button>
      </div>
    </section>
  );
}

function ConsultationCard({ title, interest }) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
      <h2 className="text-xl font-extrabold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">Discuss your requirements and available options with the Trivoxa team.</p>
      <a href={`/contact?interest=${encodeURIComponent(interest)}`} className="mt-5 block rounded-lg bg-indigo-700 px-5 py-3 text-center text-sm font-bold text-white hover:bg-indigo-800">Send an Inquiry</a>
      <a href="https://wa.me/916300275894" target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-green-300 bg-white px-5 py-3 text-sm font-bold text-green-700">
        <FaWhatsapp /> WhatsApp
      </a>
    </aside>
  );
}

function NotFound() {
  return (
    <main className="min-h-[60vh] bg-white px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold text-slate-950">Service not found</h1>
      <a href="/" className="mt-5 inline-block text-sm font-bold text-indigo-600">Return to homepage</a>
    </main>
  );
}
