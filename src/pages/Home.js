import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft, FaArrowRight, FaBriefcase, FaCheck, FaChevronDown,
  FaChalkboardTeacher, FaCode, FaComments, FaLinkedin, FaLaptopCode,
  FaSearch, FaFileAlt, FaProjectDiagram,
  FaLaptop, FaCheckCircle, FaGlobe, FaShieldAlt, FaMobileAlt, FaUsers,
  FaExclamationCircle, FaDatabase,
  FaBug, FaNetworkWired,
} from "react-icons/fa";
import Footer from "../components/Footer";
// import CourseArtwork from "../components/CourseArtwork";
import hero from "../images/hero.jpg";
import fullstackImage from "../images/fullstack.jpg";
import uiUxImage from "../images/uxuidesign.jpg";
import digitalMarketingImage from "../images/digitalM.jpg";
import courseHubData from "../data/courseHubData.json";
import useSchema from "../hooks/useSchema";
import usePageMeta from "../hooks/usePageMeta";
import { api } from "../utils/api";

// const courseCategories = [
//   "All Courses",
//   "Full Stack Development",
//   "AI & Generative AI",
//   "Software Testing",
//   "Cloud & DevOps",
//   "Data Engineering",
//   "Enterprise Technologies",
//   "Design & Marketing",
// ];

// const popularCourses = [
//   "mern-full-stack-course-training",
//   "python-full-stack-ai-course-training",
//   "java-full-stack-ai-course-training",
//   "generative-ai-genai-course-training",
//   "playwright-automation-testing-course-training",
//   "aws-cloud-computing-course-training",
//   "snowflake-data-engineering-course-training",
//   "ui-ux-design-course-training",
// ];

const learningSteps = [
  ["Career Counseling", "Discuss your goals and choose an appropriate learning path."],
  ["Technology Fundamentals", "Build a strong foundation in the tools and concepts used in your course."],
  ["Practical Training", "Learn through guided coding labs, exercises, and instructor feedback."],
  ["Real-World Projects", "Apply skills to practical applications and portfolio-ready project work."],
  ["Interview Preparation", "Practice technical questions, scenarios, mock interviews, and explanations."],
  ["Career Assistance", "Improve your resume, professional profiles, and interview readiness."],
];

const workSupportCourses = [
  "java-full-stack-developer-course-training",
  "python-full-stack-developer-course-training",
  "mern-full-stack-course-training",
  "mean-full-stack-course-training",
  "playwright-automation-testing-course-training",
];

const faqs = [
  ["Which course is suitable for beginners?", "Beginners can start with MERN or Java/Python Full Stack, React, UI/UX, or other fundamentals-based courses. A counsellor can recommend a track after discussing your goals."],
  ["Do you provide online and offline training?", "Online and classroom options are listed in the course catalog. Availability is confirmed for each batch."],
  ["Do I need programming knowledge before joining?", "No prior programming knowledge is required for beginner-suitable courses. Course prerequisites are explained before enrollment."],
  ["Will I work on real-world projects?", "Yes. Course projects and assignments are designed to provide practical application and project walkthrough experience."],
  ["Is interview preparation included?", "Included interview preparation depends on the course and may cover technical questions, coding practice, mock interviews, and project explanation."],
  ["Do you provide course completion certificates?", "Course completion certificates are issued according to the applicable course policy. External certifications or exam vouchers are only included if confirmed."],
  ["Which technologies are available for work support?", "Work support is currently available for Java Full Stack, Python Full Stack, MERN Full Stack, MEAN Full Stack, and Playwright Automation Testing."],
  ["How can I book a free demo?", "Use the demo form on this page or contact the team. A course advisor can discuss your goals and available learning options."],
  ["What are the course fees and payment options?", "Course fees and available payment options are shown in the course information and confirmed by a counsellor before enrollment."],
];

function HeroSection() {
  const navigate = useNavigate();
  const scrollToDemo = () => document.getElementById("free-demo")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-indigo-50 py-8 sm:py-12 lg:py-16 xl:py-20">
      <div className="page-container">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex whitespace-nowrap rounded-full border border-indigo-100 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-indigo-700 shadow-sm sm:px-4 sm:text-xs sm:tracking-[0.16em]">
              Learn. Practice. Build Your Career.
            </p>
            <h1 className="text-[32px] font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              IT Training, Job Support &amp; Interview Assistance in Bangalore
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
              Trivoxa Technologies provides professional IT training, technical job support, interview preparation and career assistance in Bangalore.
              Learn industry-relevant technologies through expert-led training, practical assignments and real-world projects.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate("/courses")} className="inline-flex items-center justify-center rounded-lg bg-orange-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-800">
                Explore Courses
              </button>
              <button onClick={scrollToDemo} className="inline-flex items-center justify-center rounded-lg border border-indigo-600 bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">
                Book Free Demo
              </button>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-slate-700 sm:flex sm:flex-wrap sm:gap-6">
              {["Online & Classroom", "Experienced Mentors", "Real-World Projects", "Career Assistance"].map((item) => (
                <span key={item} className="flex items-center gap-2"><FaCheck className="text-indigo-600" />{item}</span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-indigo-100/60 -rotate-2" />
            <img src={hero} alt="Students learning software development at Trivoxa Technologies" width="1200" height="800" fetchPriority="high" className="relative h-[320px] w-full rounded-[1.5rem] object-cover shadow-2xl sm:h-[420px]" />
            <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:left-[-20px] sm:right-auto sm:w-[310px]">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600"><FaLaptopCode /></div>
              <div className="ml-3 mr-auto">
                <p className="text-sm font-bold text-slate-900">Hands-on learning</p>
                <p className="text-xs text-slate-500">Practice, projects, and mentorship</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustedTechnologySection() {
  const icons = [FaCode, FaGlobe, FaShieldAlt, FaMobileAlt, FaUsers, FaBriefcase];
  return (
    <section className="border-t border-slate-100 bg-slate-50 py-8 sm:py-10">
      <div className="page-container text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 sm:text-sm">
          Trusted by Industry Leaders &amp; Innovators
        </p>
        <div className="mt-6 flex items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {icons.map((Icon, index) => (
            <Icon key={index} aria-hidden="true" className="h-7 w-7 text-slate-400 sm:h-8 sm:w-8" />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCoursesSection() {
  const navigate = useNavigate();
  const featuredCourses = [
    {
      title: "Full Stack Web Development (MERN)",
      subtitle: "Beginner to advanced with projects",
      image: fullstackImage,
      slug: "mern-full-stack-course-training",
      alt: "MERN stack development using MongoDB, Express, React and Node.js",
    },
    {
      title: "Advanced UI/UX Product Design",
      subtitle: "Design systems and prototypes",
      image: uiUxImage,
      slug: "ui-ux-design-course-training",
      alt: "UI/UX design course with Figma and product design tools",
    },
    {
      title: "Digital Marketing Strategy & Growth",
      subtitle: "SEO, Ads, Growth tactics",
      image: digitalMarketingImage,
      slug: "digital-marketing-course-training",
      alt: "Digital marketing strategy and growth course",
    },
  ];

  return (
    <section className="section-pad bg-white">
      <div className="page-container">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end sm:gap-6">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">Explore Our Professional IT Training Courses</h2>
            <p className="mt-3 max-w-3xl text-sm text-slate-600 sm:text-base">
              Upgrade your technical skills with industry-oriented courses in MERN Stack, MEAN Stack, Java Full Stack,
              Python Full Stack, React JS, Angular, Playwright Automation Testing, AWS, DevOps, ServiceNow,
              Generative AI, Snowflake and Databricks. Our programs are designed for students, freshers and working professionals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/courses")}
            className="hidden shrink-0 items-center rounded-lg border border-indigo-300 px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:border-indigo-600 hover:bg-indigo-50 hover:text-indigo-800 sm:inline-flex"
          >
            View all courses <FaArrowRight aria-hidden="true" className="ml-2" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredCourses.map((course) => (
            <article key={course.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_24px_rgba(15,23,42,0.10)]">
              <img
                src={course.image}
                alt={course.alt}
                loading="lazy"
                className="h-52 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-950">{course.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{course.subtitle}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/courses/${course.slug}`)}
                    className="rounded-lg bg-orange-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-800"
                  >
                    Enroll
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate(`/courses/${course.slug}`)}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-slate-300 px-3 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:text-indigo-700"
                  >
                    <span>View Syllabus</span>
                    <FaArrowRight aria-hidden="true" className="ml-2 shrink-0" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate("/courses")}
          className="mt-7 w-full rounded-lg border border-indigo-200 py-3 text-sm font-semibold text-indigo-600 sm:hidden"
        >
          View all courses →
        </button>
      </div>
    </section>
  );
}

// function CoursesSection() {
//   const navigate = useNavigate();
//   const [category, setCategory] = useState("All Courses");
//   const visible = courseHubData.courses.filter((course) =>
//     category === "All Courses"
//       ? popularCourses.includes(course.slug)
//       : course.category === category
//   ).slice(0, 8);

//   return (
//     <section className="section-pad bg-white">
//       <div className="page-container">
//         <div className="max-w-3xl">
//           <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Explore Courses</p>
//           <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Explore Our Job-Oriented IT Courses</h2>
//           <p className="mt-3 text-slate-600">Choose the right technology, develop practical skills, and prepare for real-world career opportunities.</p>
//         </div>
//         <div className="mt-7 flex gap-2 overflow-x-auto pb-3">
//           {courseCategories.map((item) => (
//             <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${category === item ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"}`}>
//               {item}
//             </button>
//           ))}
//         </div>
//         {visible.length ? (
//           <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             {visible.map((course) => (
//               <article key={course.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
//                 <CourseArtwork course={course} className="h-44 w-full" />
//                 <div className="flex flex-1 flex-col p-5">
//                   <h3 className="min-h-[48px] text-base font-bold leading-6 text-slate-950">{course.title}</h3>
//                   <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">{course.category}</p>
//                   <div className="mt-3 space-y-2 text-sm text-slate-600">
//                     <p className="flex items-center gap-2"><FaClock className="text-indigo-500" />{course.duration}</p>
//                     <p>Level: {course.level}</p>
//                     <p>Mode: {(course.trainingModes || []).join(", ")}</p>
//                   </div>
//                   <div className="mt-5 grid grid-cols-2 gap-2">
//                     <button onClick={() => navigate(`/courses/${course.slug}`)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:border-indigo-400 hover:text-indigo-700">View Syllabus</button>
//                     <button onClick={() => navigate(`/courses/${course.slug}`)} className="rounded-lg bg-orange-700 px-3 py-2 text-xs font-bold text-white hover:bg-orange-800">Enroll Now</button>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         ) : (
//           <p className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">Courses in this category are available from the course catalogue. <button onClick={() => navigate("/courses")} className="font-bold text-indigo-600">View all courses</button></p>
//         )}
//         <div className="mt-8 text-center">
//           <button onClick={() => navigate("/courses")} className="inline-flex items-center gap-2 rounded-lg border border-indigo-600 px-6 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50">
//             View All Courses <FaArrowRight />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

function WhyChooseSection() {
  const features = [
    [FaChalkboardTeacher, "Experienced IT Mentors", "Learn from professionals with practical industry experience."],
    [FaCode, "Hands-on Learning", "Practice concepts through coding exercises and assignments."],
    [FaProjectDiagram, "Real-World Projects", "Build applications based on practical business scenarios."],
    [FaNetworkWired, "Structured Learning Roadmaps", "Progress from fundamentals to advanced concepts."],
    [FaLaptop, "Flexible Learning", "Choose from available online and classroom learning options."],
    [FaComments, "Career Preparation", "Get guidance on interviews, resumes, and professional profiles."],
  ];
  return (
    <section className="section-pad bg-slate-50">
      <div className="page-container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">Why Choose Trivoxa Technologies?</h2>
          <p className="mt-3 text-slate-600">Our training programs focus on practical knowledge, industry expectations, and professional development.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, title, text]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon /></div>
              <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LearningJourneySection() {
  return (
    <section className="section-pad bg-white">
      <div className="page-container">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Learning Journey</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Your Step-by-Step Learning Roadmap</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {learningSteps.map(([title, text], index) => (
            <article key={title} className="relative rounded-2xl border border-slate-200 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">{index + 1}</span>
              <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const navigate = useNavigate();
  const projects = [
    [FaLaptopCode, "E-commerce Applications"],
    [FaBriefcase, "Full Stack Business Applications"],
    [FaProjectDiagram, "AI-Powered Applications"],
    [FaNetworkWired, "REST API Development"],
    [FaBug, "Automation Testing Frameworks"],
    [FaDatabase, "Data Engineering Pipelines"],
  ];
  return (
    <section className="section-pad bg-indigo-950 text-white">
      <div className="page-container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">Practical Projects</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Corporate Training and IT Solutions</h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-300">
              Trivoxa Technologies provides customized corporate training, software development, product engineering,
              IT consulting, staff augmentation and technology solutions to support business growth and workforce development.
            </p>
            <button onClick={() => navigate("/courses")} className="mt-7 rounded-lg bg-orange-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-800">Explore Practical Training</button>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {projects.map(([Icon, title]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <Icon className="text-2xl text-indigo-300" />
                <h3 className="mt-4 text-sm font-bold">{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkSupportSection() {
  const navigate = useNavigate();
  const courses = workSupportCourses.map((slug) => courseHubData.courses.find((course) => course.slug === slug)).filter(Boolean);
  const offers = [
    "One-to-one technical mentoring",
    "Code review and debugging",
    "Application architecture guidance",
    "API integration guidance",
    "Automation framework assistance",
    "Technical concept explanations",
    "Problem-solving sessions",
    "Flexible support timings",
  ];
  return (
    <section id="work-support" className="section-pad bg-slate-50">
      <div className="page-container">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Work &amp; Job Support</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Professional IT Job Support in Bangalore</h2>
          <p className="mt-3 text-slate-600">
            Improve your technical skills with personalized job support and expert mentorship.
            Get guidance on software development, debugging, API integration, automation testing,
            application architecture, cloud technologies and technical problem-solving.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-bold text-slate-900">Support Services</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {offers.map((offer) => (
                <li key={offer} className="flex items-start gap-2 text-sm text-slate-600"><FaCheck className="mt-1 shrink-0 text-indigo-600" />{offer}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
            <h3 className="font-bold text-slate-900">Supported Technologies</h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {courses.map((course) => (
                <button key={course.slug} onClick={() => navigate(`/courses/${course.slug}`)} className="rounded-xl bg-white px-3 py-4 text-left text-sm font-bold text-slate-800 shadow-sm hover:text-indigo-700">
                  {course.title.replace(" Developer Course Training", "").replace(" Course Training", "")}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-600">Authorized technical mentoring and guidance only. Please protect employer confidentiality and do not share proprietary code, credentials, or unauthorized access details.</p>
          </div>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button onClick={() => navigate("/contact")} className="rounded-lg bg-orange-700 px-6 py-3 text-sm font-bold text-white hover:bg-orange-800">Get Work Support</button>
          <button onClick={() => navigate("/contact")} className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-700">Consult an Expert</button>
        </div>
      </div>
    </section>
  );
}

function CareerSection() {
  const navigate = useNavigate();
  const services = [
    [FaComments, "Interview Preparation", "Mock interviews, technical discussions, scenario-based questions, and personalized feedback."],
    [FaFileAlt, "Professional Resume Writing", "ATS-friendly resume writing and editing based on genuine skills, experience, projects, and achievements."],
    [FaSearch, "Naukri Profile Optimization", "Improve your profile with relevant technical keywords, skills, headlines, and summaries."],
    [FaLinkedin, "LinkedIn Profile Optimization", "Strengthen your professional presence with an effective headline, summary, skills, and experience."],
  ];
  return (
    <section id="career-assistance" className="section-pad bg-white">
      <div className="page-container">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Career Assistance</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Technical Interview Preparation and Assistance</h2>
          <p className="mt-3 text-slate-600">
            Prepare confidently for IT interviews with technical mock interviews, coding assessments,
            resume reviews, project explanation practice and personalized feedback from industry professionals.
          </p>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([Icon, title, text]) => (
            <article key={title} className="rounded-2xl border border-slate-200 p-6">
              <Icon className="text-2xl text-indigo-600" />
              <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <button onClick={() => navigate("/contact")} className="mt-8 rounded-lg bg-orange-700 px-6 py-3 text-sm font-bold text-white hover:bg-orange-800">Explore Career Assistance</button>
      </div>
    </section>
  );
}

function UpcomingBatchesSection() {
  const navigate = useNavigate();
  const featured = courseHubData.courses.filter((course) =>
    ["mern-full-stack-course-training", "python-full-stack-ai-course-training", "playwright-automation-testing-course-training", "aws-cloud-computing-course-training"].includes(course.slug)
  );
  return (
    <section className="section-pad bg-slate-50">
      <div className="page-container">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Training Batches</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Upcoming IT Training Batches</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {featured.map((course) => (
            <article key={course.slug} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900">{course.title}</h3>
              <p className="mt-3 text-sm text-slate-600">Start date: Confirm with a course adviser</p>
              <p className="mt-1 text-sm text-slate-600">Timing &amp; mode: Available weekday/weekend options, online or classroom</p>
              <div className="mt-5 flex gap-3">
                <button onClick={() => navigate(`/courses/${course.slug}`)} className="rounded-lg bg-orange-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-800">Enroll</button>
                <button onClick={() => navigate("/contact")} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700">Book Demo</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const sliderRef = useRef(null);
  const navigate = useNavigate();
  const scroll = (direction) => sliderRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  const reviews = [
    ["Kushal Reddy", "Digital Marketing Certification Training", "Digital marketing training was practical and engaging, with topics including SEO, ads, analytics, email marketing, and ORM covered through assignments and real tasks."],
    ["Mahesh Kudugal", "Python Full Stack Training", "The Python Full Stack training was informative, with instructors sharing practical insights and real-world examples that strengthened my understanding."],
    ["Raviranjan", "Java Full Stack Training", "I joined the Java Full Stack course with little coding knowledge and gained practical confidence while building my own projects."],
  ];
  return (
    <section className="section-pad bg-white">
      <div className="page-container">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">Learner Stories</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Student Success Stories</h2>
          </div>
          <div className="hidden gap-2 sm:flex">
            <button aria-label="Previous testimonial" onClick={() => scroll(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300"><FaArrowLeft /></button>
            <button aria-label="Next testimonial" onClick={() => scroll(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300"><FaArrowRight /></button>
          </div>
        </div>
        <div ref={sliderRef} className="mt-8 flex snap-x gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {reviews.map(([name, role, text]) => (
            <article key={name} className="w-[88%] shrink-0 snap-start rounded-2xl border border-slate-200 p-6 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]">
              <p className="text-sm leading-7 text-slate-600">"{text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">{name.split(" ").map((part) => part[0]).join("")}</div>
                <div><p className="text-sm font-bold text-slate-900">{name}</p><p className="text-xs text-slate-500">{role}</p></div>
              </div>
            </article>
          ))}
        </div>
        <button onClick={() => navigate("/contact")} className="mt-5 text-sm font-bold text-indigo-600">Share Your Learning Experience</button>
      </div>
    </section>
  );
}

function DemoSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "", mode: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "Enter your full name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid mobile number";
    if (!form.interest) next.interest = "Select a course or service";
    if (!form.mode) next.mode = "Select a learning mode";
    return next;
  };
  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };
  const submit = async (event) => {
    event.preventDefault();
    const next = validate();
    if (Object.keys(next).length) { setErrors(next); return; }
    setStatus("loading");
    try {
      await api.submitContact({
        name: form.name,
        email: form.email,
        phone: form.phone,
        interest: form.interest,
        message: `Free demo request. Preferred mode: ${form.mode}.${form.message ? ` ${form.message}` : ""}`,
      });
      setStatus("success");
      setForm({ name: "", phone: "", email: "", interest: "", mode: "", message: "" });
    } catch (error) {
      setStatus(error?.message || "Submission failed. Please try again.");
    }
  };
  const inputClass = (name) => `mt-1 w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition ${errors[name] ? "border-red-400" : "border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"}`;
  return (
    <section id="free-demo" className="section-pad bg-indigo-950">
      <div className="page-container">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="text-white">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-300">Free Demo</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Start Your IT Career with Trivoxa Technologies</h2>
            <p className="mt-4 max-w-lg leading-7 text-indigo-100">Book a free demo and discuss your learning goals, available courses, and a personalized career roadmap with our team.</p>
          </div>
          <form onSubmit={submit} noValidate className="rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
            {status === "success" && <div className="mb-4 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"><FaCheckCircle />Your demo request was submitted successfully.</div>}
            {status && status !== "loading" && status !== "success" && <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"><FaExclamationCircle />{status}</div>}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-700">Full Name
                <input name="name" value={form.name} onChange={update} className={inputClass("name")} placeholder="Your name" />
                {errors.name && <span className="mt-1 block text-xs text-red-500">{errors.name}</span>}
              </label>
              <label className="text-sm font-semibold text-slate-700">Mobile Number
                <input name="phone" value={form.phone} onChange={update} className={inputClass("phone")} placeholder="+91 XXXXX XXXXX" />
                {errors.phone && <span className="mt-1 block text-xs text-red-500">{errors.phone}</span>}
              </label>
              <label className="text-sm font-semibold text-slate-700">Email Address
                <input name="email" type="email" value={form.email} onChange={update} className={inputClass("email")} placeholder="you@example.com" />
                {errors.email && <span className="mt-1 block text-xs text-red-500">{errors.email}</span>}
              </label>
              <label className="text-sm font-semibold text-slate-700">Interested Course or Service
                <select name="interest" value={form.interest} onChange={update} className={inputClass("interest")}>
                  <option value="">Select an option</option>
                  {courseHubData.courses.map((course) => <option key={course.slug} value={course.title}>{course.title}</option>)}
                  <option value="Work Support">Work Support</option>
                  <option value="Career Assistance">Career Assistance</option>
                </select>
                {errors.interest && <span className="mt-1 block text-xs text-red-500">{errors.interest}</span>}
              </label>
              <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Preferred Learning Mode
                <select name="mode" value={form.mode} onChange={update} className={inputClass("mode")}>
                  <option value="">Select mode</option><option>Online</option><option>Classroom</option><option>Hybrid</option>
                </select>
                {errors.mode && <span className="mt-1 block text-xs text-red-500">{errors.mode}</span>}
              </label>
              <label className="text-sm font-semibold text-slate-700 sm:col-span-2">Message
                <textarea name="message" value={form.message} onChange={update} rows="3" className={inputClass("message")} placeholder="Tell us about your goals" />
              </label>
            </div>
            <button type="submit" disabled={status === "loading"} className="mt-5 w-full rounded-lg bg-orange-700 py-3 text-sm font-bold text-white hover:bg-orange-800 disabled:opacity-60">
              {status === "loading" ? "Submitting..." : "Book My Free Demo"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="section-pad bg-white">
      <div className="page-container">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">FAQs</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-950 sm:text-4xl">Frequently Asked Questions</h2>
          </div>
          <div className="mt-8 space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-xl border border-slate-200 bg-white px-5 py-4 open:border-indigo-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                  {question}
                  <FaChevronDown className="shrink-0 text-slate-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta({
    title: "IT Training & Job Support in Bangalore | Trivoxa Technologies",
    description: "Trivoxa Technologies offers IT training, job support, interview assistance, full stack development, AI, cloud and software testing courses in Bangalore.",
    keywords: "Trivoxa Technologies, IT training institute in Bangalore, software training institute in Marathahalli, IT job support, interview assistance, MERN stack training, MEAN stack training, Python full stack training, Java full stack training, React JS training, Angular training, Playwright automation testing, ServiceNow training, AWS training, DevOps training, Generative AI training, Agentic AI training, Snowflake training, Databricks training, corporate training Bangalore, online IT courses, classroom IT training",
    canonical: "https://trivoxatechnologies.in/",
  });
  useSchema([
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      name: "Trivoxa Technologies",
      url: "https://trivoxatechnologies.in/",
      description: "Professional IT training, practical learning, technical mentoring, and career development.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://trivoxatechnologies.in/",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ]);

  return (
    <main>
      <HeroSection />
      <TrustedTechnologySection />
      <FeaturedCoursesSection />
      <WhyChooseSection />
      <LearningJourneySection />
      <ProjectsSection />
      <WorkSupportSection />
      <CareerSection />
      <UpcomingBatchesSection />
      <TestimonialsSection />
      <DemoSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
