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
        {d.hero.heading} <span className="text-indigo-600">{d.hero.highlight}</span>
      </h1>
      <p className="text-gray-600 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
        {d.hero.paragraph}
      </p>
    </section>
  );
}

function CoursesSection({ d, allCourses }) {
  const navigate = useNavigate();

  return (
    <section className="bg-[#f8f9fc] py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {allCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mb-10">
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
  usePageMeta(d.seo || {});
  useSchema([
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "name": "Trivoxa Technologies",
      "url": "https://trivoxatech.com",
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
            "url": `https://trivoxatechnologies.in/courses/${c.slug || toCourseSlug(c.title)}`
          }
        }))
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": d.hero.heading,
      "url": "https://trivoxatechnologies.in/courses",
      "itemListElement": allCourses.map((c, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": c.title,
        "url": `https://trivoxatechnologies.in/courses/${c.slug || toCourseSlug(c.title)}`
      }))
    }
  ]);
  return (
    <div>
      <Hero d={d} />
      <CoursesSection d={d} allCourses={allCourses} />
      <CTA d={d} />
      <Footer />
    </div>
  );
}
