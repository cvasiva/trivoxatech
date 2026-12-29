import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaClock, FaSignal } from "react-icons/fa";
import Footer from "../components/Footer";
import CourseArtwork from "../components/CourseArtwork";
import staticCourseData from "../data/courseData.json";
import staticD from "../data/coursesData.json";
import useSchema from "../hooks/useSchema";
import usePageData from "../hooks/usePageData";
import usePageMeta from "../hooks/usePageMeta";
import { buildCourseCatalog, toCourseSlug } from "../utils/courseCatalog";

/* ================= HERO ================= */
function Hero({ d }) {
  return (
    <section className="bg-indigo-50 text-center py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <p className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-3">Home › Courses Hub</p>
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
        {d.seo?.h1 || "Professional IT Training Courses in Bangalore"}
      </h1>
      <p className="text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
        {d.hero.paragraph}
      </p>
    </section>
  );
}

function CourseAreasSection() {
  const areas = [
    ["Full Stack Development Courses", "Learn to develop complete web applications with MERN Stack, MEAN Stack, Java Full Stack and Python Full Stack training. Master frontend development, backend programming, REST APIs, databases, authentication and application deployment."],
    ["Frontend Development Courses", "Build responsive and interactive web applications using Angular, React JS, JavaScript, TypeScript, HTML and CSS. Develop practical skills through reusable components, API integration and modern frontend development practices."],
    ["Artificial Intelligence and Data Engineering Courses", "Explore modern AI and data technologies through Generative AI, Agentic AI, Snowflake and Databricks training. Learn AI application development, data processing, intelligent automation and practical enterprise use cases."],
    ["Cloud Computing and DevOps Courses", "Develop cloud infrastructure and deployment skills through AWS Cloud, DevOps and Site Reliability Engineering training. Learn Docker, Kubernetes, CI/CD pipelines, infrastructure automation and cloud management."],
    ["Software Testing and Automation Courses", "Build practical software quality assurance skills with Playwright automation testing. Learn TypeScript, browser automation, API testing, Page Object Model, test fixtures and continuous integration."],
  ];

  return (
    <section className="bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-bold text-gray-900">Explore Our Industry-Relevant Courses</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {areas.map(([title, paragraph]) => (
            <article key={title} className="rounded-xl border border-gray-200 p-5">
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">{paragraph}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoursesSection({ d, allCourses }) {
  const navigate = useNavigate();

  return (
    <section className="bg-[#f8f9fc] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {allCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
            {allCourses.map((course) => (
                  <article key={course.id} onClick={() => navigate(`/courses/${course.slug}`)}
                    onKeyDown={(event) => {
                      if (event.target === event.currentTarget && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        navigate(`/courses/${course.slug}`);
                      }
                    }}
                    tabIndex={0} role="group" aria-label={`${course.title}. Press Enter to view course details.`}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <Link to={`/courses/${course.slug}`} onClick={(event) => event.stopPropagation()} className="block h-40 overflow-hidden bg-gray-200">
                      <CourseArtwork course={course} className="h-full w-full" />
                    </Link>
                    <div className="p-4 flex flex-1 flex-col gap-3">
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
                        <span className="flex items-center gap-1"><FaClock className="text-indigo-600" />{course.duration}</span>
                        <span className="flex items-center gap-1"><FaSignal className="text-indigo-600" />{course.category}</span>
                      </div>
                      <Link to={`/courses/${course.slug}`} onClick={(event) => event.stopPropagation()} className="font-semibold text-base text-gray-900 hover:text-indigo-700">{course.title}</Link>
                      <p className="text-sm text-gray-600 flex-1">{course.desc}</p>
                      <div className="flex gap-2 pt-1">
                        <button onClick={(event) => { event.stopPropagation(); navigate(`/courses/${course.slug}?enroll=1`); }} className="flex-1 bg-indigo-700 text-white py-2 rounded text-sm font-medium hover:bg-indigo-800">Enroll Now</button>
                        <Link to={`/courses/${course.slug}`} onClick={(event) => event.stopPropagation()} className="flex-1 border border-gray-300 py-2 rounded text-center text-sm font-medium hover:bg-gray-50">View Details</Link>
                      </div>
                    </div>
                  </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12"><p className="text-gray-500 text-sm">{d.empty}</p></div>
        )}
      </div>
    </section>
  );
}

function CTA({ d }) {
  return (
    <section className="bg-indigo-50 py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 lg:gap-12">
        <div className="flex-1">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">{d.enterpriseCta.heading}</h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 sm:mt-3">{d.enterpriseCta.paragraph}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
          <button className="bg-indigo-700 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-medium hover:bg-indigo-800 transition whitespace-nowrap">
            {d.enterpriseCta.primaryBtn}
          </button>
          <button className="border border-indigo-600 text-indigo-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-medium hover:bg-indigo-50 transition whitespace-nowrap">
            {d.enterpriseCta.secondaryBtn}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ================= PAGE ================= */
export default function CoursesPage() {
  const d = usePageData("coursesData", staticD);
  const courseDataLive = usePageData("courseData", staticCourseData);
  const allCourses = buildCourseCatalog(courseDataLive?.courses || staticCourseData.courses);
  usePageMeta({
    title: "IT Training Courses in Bangalore | Trivoxa Technologies",
    description: "Explore IT training courses at Trivoxa Technologies in Bangalore. Learn Full Stack, AI, AWS, DevOps, Playwright, ServiceNow and more with practical projects.",
    keywords: "IT courses in Bangalore, software training courses, professional IT training, MERN stack course, MEAN stack course, Python full stack course, Java full stack course, Angular course, React JS course, UI UX design course, Playwright automation testing, AWS cloud training, DevOps training, ServiceNow training, Generative AI course, Agentic AI course, Snowflake training, Databricks training, digital marketing course, online IT training, classroom IT training, Trivoxa Technologies",
    ogTitle: "IT Training Courses in Bangalore | Trivoxa Technologies",
    ogDescription: "Explore industry-relevant IT courses with expert-led training, practical projects and career guidance.",
    canonical: "https://www.trivoxatechnologies.in/courses",
  });
  useSchema([
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Trivoxa Technologies",
      "url": "https://www.trivoxatechnologies.in",
      "description": d.hero.paragraph,
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": d.hero.heading,
        "itemListElement": allCourses.map((c) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Course",
            "name": c.title,
            "description": c.desc,
            "provider": { "@type": "Organization", "name": "Trivoxa Technologies" },
            "url": `https://www.trivoxatechnologies.in/courses/${c.slug || toCourseSlug(c.title)}`
          }
        }))
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": d.hero.heading,
      "url": "https://www.trivoxatechnologies.in/courses",
      "itemListElement": allCourses.map((c, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": c.title,
        "url": `https://www.trivoxatechnologies.in/courses/${c.slug || toCourseSlug(c.title)}`
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivoxatechnologies.in" },
        { "@type": "ListItem", "position": 2, "name": "Courses", "item": "https://www.trivoxatechnologies.in/courses" }
      ]
    },
  ]);
  return (
    <div>
      <Hero d={d} />
      <CourseAreasSection />
      <CoursesSection d={d} allCourses={allCourses} />
      <CTA d={d} />
      <Footer />
    </div>
  );
}
