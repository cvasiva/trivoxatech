import React from "react";
import { FaArrowRight, FaAws, FaCode, FaJava } from "react-icons/fa";
import {
  SiAngular, SiDocker, SiFastapi, SiKubernetes, SiMysql, SiNextdotjs,
  SiPostgresql, SiPython, SiReact, SiSpring,
} from "react-icons/si";

const skillIcons = {
  Python: SiPython,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  FastAPI: SiFastapi,
  PostgreSQL: SiPostgresql,
  Docker: SiDocker,
  AWS: FaAws,
  Kubernetes: SiKubernetes,
  Java: FaJava,
  "Spring Boot": SiSpring,
  Angular: SiAngular,
  MySQL: SiMysql,
};

export default function PlacementCard({ candidate, onOpen }) {
  const initials = candidate.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2);
  return (
    <button
      type="button"
      onClick={(event) => onOpen?.(candidate, event.currentTarget)}
      aria-label={`View ${candidate.name}'s placement story`}
      className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
    >
      <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-orange-50">
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-indigo-600 text-2xl font-extrabold text-white shadow-lg" aria-label={`${candidate.name} initials`}>
          {initials}
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-700">
          Trivoxa Learner
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">{candidate.course}</p>
        <h3 className="mt-2 text-xl font-extrabold text-slate-950">{candidate.name}</h3>
        <p className="mt-1 text-sm font-semibold text-slate-700">{candidate.designation}</p>
        <p className="mt-2 text-xs text-slate-500">
          {candidate.experience}{candidate.location ? ` · ${candidate.location}` : ""}
        </p>
        <div className="mt-4 rounded-xl bg-indigo-50 px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-wide text-indigo-600">Annual Salary Package</p>
          <p className="mt-1 text-2xl font-extrabold text-indigo-950">₹{candidate.salaryLpa} LPA</p>
        </div>
        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Key Technical Skills</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {candidate.skills.map((skill) => {
              const Icon = skillIcons[skill] || FaCode;
              return (
                <span key={skill} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700">
                  <Icon aria-hidden="true" className="text-sm text-indigo-600" />
                  {skill}
                </span>
              );
            })}
          </div>
        </div>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600">
          View Success Story <FaArrowRight aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
