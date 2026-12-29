import React from "react";
import { FaAws, FaCog, FaJava, FaPlay, FaServer } from "react-icons/fa";
import {
  SiAngular, SiTypescript, SiReact, SiFigma, SiMongodb, SiExpress,
  SiNodedotjs, SiSpring, SiPython, SiDjango, SiGoogleads, SiMeta,
  SiGoogleanalytics, SiGithubactions, SiKubernetes,
  SiDocker, SiJenkins, SiTerraform,
} from "react-icons/si";
import awsCourseArtwork from "../images/aws-cloud-course.png";
import angularCourseArtwork from "../images/angular-course.png";
import digitalMarketingCourseArtwork from "../images/digital-marketing-course.png";
import devopsCourseArtwork from "../images/devops-sre-course.png";
import databricksCourseArtwork from "../images/databricks-course.png";
import generativeAiCourseArtwork from "../images/generative-ai-course.png";
import agenticAiCourseArtwork from "../images/agentic-ai-course.png";
import javaCourseArtwork from "../images/java-full-stack-course.png";
import meanCourseArtwork from "../images/mean-full-stack-course.png";
import mernCourseArtwork from "../images/mern-full-stack-course.png";
import playwrightCourseArtwork from "../images/playwright-course.png";
import pythonCourseArtwork from "../images/python-full-stack-course.png";
import reactCourseArtwork from "../images/react-course.png";
import serviceNowCourseArtwork from "../images/servicenow-course.png";
import snowflakeCourseArtwork from "../images/snowflake-course.png";
import uiUxArtwork from "../images/ui-ux-course.png";

const technologyMarks = {
  angular: { icon: SiAngular, color: "#DD0031" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  react: { icon: SiReact, color: "#149ECA" },
  figma: { icon: SiFigma, color: "#F24E1E" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  express: { icon: SiExpress, color: "#303030" },
  node: { icon: SiNodedotjs, color: "#339933" },
  java: { icon: FaJava, color: "#ED8B00" },
  spring: { icon: SiSpring, color: "#6DB33F" },
  python: { icon: SiPython, color: "#3776AB" },
  django: { icon: SiDjango, color: "#092E20" },
  googleAds: { icon: SiGoogleads, color: "#4285F4" },
  meta: { icon: SiMeta, color: "#0866FF" },
  analytics: { icon: SiGoogleanalytics, color: "#E37400" },
  playwright: { icon: FaPlay, color: "#2EAD33", label: "Playwright" },
  github: { icon: SiGithubactions, color: "#2088FF" },
  aws: { icon: FaAws, color: "#FF9900" },
  serviceNow: { icon: FaCog, color: "#62D84E" },
  serviceDesk: { icon: FaServer, color: "#286E6B" },
  docker: { icon: SiDocker, color: "#2496ED" },
  kubernetes: { icon: SiKubernetes, color: "#326CE5" },
  jenkins: { icon: SiJenkins, color: "#D24939" },
  terraform: { icon: SiTerraform, color: "#7B42BC" },
};

const courseArtwork = {
  "angular-course-training": { marks: ["angular", "typescript", "node"], background: "#FFF4F5" },
  "react-js-course-training": { marks: ["react", "typescript", "github"], background: "#EFFAFF" },
  "ui-ux-design-course-training": { marks: ["figma", "react"], background: "#FFF5F0" },
  "mern-full-stack-course-training": { marks: ["mongodb", "express", "react", "node"], background: "#F2F9F2" },
  "mean-full-stack-course-training": { marks: ["mongodb", "express", "angular", "node"], background: "#F7F5FF" },
  "java-full-stack-developer-course-training": { marks: ["java", "spring", "react"], background: "#EEF2FF" },
  "python-full-stack-developer-course-training": { marks: ["python", "django", "react"], background: "#F1F6FF" },
  "digital-marketing-course-training": { marks: ["googleAds", "meta", "analytics"], background: "#F1F8FF" },
  "playwright-automation-testing-course-training": { marks: ["playwright", "typescript", "github"], background: "#F3FAF2" },
  "aws-cloud-computing-course-training": { marks: ["aws", "github", "terraform"], background: "#FFF8EC" },
  "servicenow-developer-course-training": { marks: ["serviceNow", "serviceDesk", "github"], background: "#F0F9F7" },
  "devops-sre-course-training": { marks: ["docker", "kubernetes", "jenkins", "terraform"], background: "#F3F5FC" },
};

const courseImageArtwork = {
  "angular-course-training": {
    src: angularCourseArtwork,
    alt: "Angular course illustration featuring Angular, TypeScript, RxJS, and HTML and CSS",
    fit: "cover",
  },
  "aws-cloud-computing-course-training": {
    src: awsCourseArtwork,
    alt: "AWS cloud computing course illustration featuring cloud services and infrastructure",
    fit: "cover",
  },
  "devops-sre-course-training": {
    src: devopsCourseArtwork,
    alt: "DevOps and SRE course illustration featuring deployment, Kubernetes, Docker, and monitoring",
    fit: "cover",
  },
  "digital-marketing-course-training": {
    src: digitalMarketingCourseArtwork,
    alt: "Digital marketing course illustration featuring SEO, Google Ads, social media, and analytics",
    fit: "cover",
  },
  "java-full-stack-developer-course-training": {
    src: javaCourseArtwork,
    alt: "Java full stack course illustration featuring Java, Spring Boot, REST APIs, and SQL",
    fit: "cover",
  },
  "mean-full-stack-course-training": {
    src: meanCourseArtwork,
    alt: "MEAN stack course illustration featuring MongoDB, Express, Angular, and Node.js",
    fit: "cover",
  },
  "mern-full-stack-course-training": {
    src: mernCourseArtwork,
    alt: "MERN stack illustration featuring MongoDB, Express, React, and Node.js",
    fit: "cover",
  },
  "playwright-automation-testing-course-training": {
    src: playwrightCourseArtwork,
    alt: "Playwright automation testing course illustration featuring Playwright, TypeScript, API testing, and CI/CD",
    fit: "cover",
  },
  "python-full-stack-developer-course-training": {
    src: pythonCourseArtwork,
    alt: "Python full stack course illustration featuring Python, Django, FastAPI, and SQL",
    fit: "cover",
  },
  "react-js-course-training": {
    src: reactCourseArtwork,
    alt: "React course illustration featuring React, JavaScript, Redux, HTML, and CSS",
    fit: "cover",
  },
  "servicenow-developer-course-training": {
    src: serviceNowCourseArtwork,
    alt: "ServiceNow developer course illustration featuring IT service workflows and automation",
    fit: "cover",
  },
  "ui-ux-design-course-training": {
    src: uiUxArtwork,
    alt: "UI/UX design course illustration featuring Figma, wireframes, prototypes, and design systems",
    fit: "cover",
  },
  "python-full-stack-ai-course-training": {
    src: pythonCourseArtwork,
    alt: "Python full stack and AI course illustration",
    fit: "cover",
  },
  "java-full-stack-ai-course-training": {
    src: javaCourseArtwork,
    alt: "Java full stack and AI course illustration",
    fit: "cover",
  },
  "generative-ai-genai-course-training": {
    src: generativeAiCourseArtwork,
    alt: "Generative AI course illustration featuring prompt engineering, retrieval augmented generation, model fine-tuning, and deployment",
    fit: "cover",
  },
  "agentic-ai-course-training": {
    src: agenticAiCourseArtwork,
    alt: "Agentic AI course illustration featuring agent design, tool use, multi-agent systems, evaluation, and deployment",
    fit: "cover",
  },
  "snowflake-data-engineering-course-training": {
    src: snowflakeCourseArtwork,
    alt: "Snowflake course illustration featuring data ingestion, virtual warehouses, security, and analytics",
    fit: "cover",
  },
  "databricks-data-engineering-course-training": {
    src: databricksCourseArtwork,
    alt: "Databricks course illustration featuring lakehouse architecture, data engineering, SQL analytics, and workflows",
    fit: "cover",
  },
  "digital-marketing-ai-course-training": {
    src: digitalMarketingCourseArtwork,
    alt: "Digital marketing and AI course illustration",
    fit: "cover",
  },
};

export default function CourseArtwork({ course, className = "" }) {
  const imageArtwork = courseImageArtwork[course.slug];
  if (imageArtwork) {
    return (
      <img
        src={imageArtwork.src}
        alt={imageArtwork.alt}
        className={`block rounded-xl bg-white object-cover ${className}`}
        style={{ objectFit: imageArtwork.fit || "cover" }}
      />
    );
  }

  const artwork = courseArtwork[course.slug] || { marks: ["react"], background: "#F5F7FA" };

  return (
    <div
      role="img"
      aria-label={`${course.title} technology logos`}
      className={`relative flex flex-col items-center justify-center gap-4 overflow-hidden p-4 ${className}`}
      style={{ backgroundColor: artwork.background }}
    >
      <div className="flex max-w-full flex-wrap items-center justify-center gap-3 sm:gap-4">
        {artwork.marks.map((mark) => {
          const { icon: Icon, color, label } = technologyMarks[mark];
          return (
            <span
              key={mark}
              className={`flex items-center justify-center bg-white shadow-sm ${label ? "h-14 min-w-16 flex-col gap-1 rounded-xl px-2 sm:h-16" : "h-14 w-14 rounded-full sm:h-16 sm:w-16"}`}
            >
              <Icon aria-hidden="true" className={`${label ? "h-5 w-5" : "h-8 w-8 sm:h-9 sm:w-9"}`} style={{ color }} />
              {label && <span className="text-[9px] font-semibold leading-none text-gray-700">{label}</span>}
            </span>
          );
        })}
      </div>
      <span className="max-w-full truncate text-center text-xs font-medium text-gray-500">
        {course.subtitle}
      </span>
    </div>
  );
}
