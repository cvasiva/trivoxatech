import courseSeoBySlug from "../data/courseSeoBySlug.json";

export { courseSeoBySlug };

export function getCourseSeo(course) {
  if (!course) return null;
  const slug = course.slug;
  return courseSeoBySlug[slug] || {
    title: `${course.title} | Trivoxa Technologies`,
    description: course.longDesc || course.desc || "",
    keywords: `${course.title}, IT course in Bangalore, professional IT training, Trivoxa Technologies`,
    h1: `${course.title} in Bangalore`,
  };
}
