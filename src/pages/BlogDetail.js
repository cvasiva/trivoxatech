import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import EnrollForm from "../components/EnrollForm";
import staticBlogDetail from "../data/blogDetailData.json";
import useSchema from "../hooks/useSchema";
import usePageData from "../hooks/usePageData";
import usePageMeta from "../hooks/usePageMeta";

const toSlug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const getHeading = (block) => {
  const match = block.split("\n", 1)[0].match(/^\*\*(.+)\*\*$/);
  return match?.[1] || "";
};

const courseRecommendations = [
  { match: /playwright|automation testing/, title: "Playwright Automation Testing", slug: "playwright-automation-testing-course-training" },
  { match: /react|mern|full stack/, title: "MERN Full Stack", slug: "mern-full-stack-course-training" },
  { match: /angular|mean/, title: "MEAN Full Stack", slug: "mean-full-stack-course-training" },
  { match: /java|spring boot/, title: "Java Full Stack", slug: "java-full-stack-developer-course-training" },
  { match: /python/, title: "Python Full Stack", slug: "python-full-stack-developer-course-training" },
  { match: /prompt engineering|generative ai|\bai\b/, title: "Generative AI", slug: "generative-ai-genai-course-training" },
  { match: /aws|cloud|devops/, title: "AWS Cloud Computing", slug: "aws-cloud-computing-course-training" },
  { match: /digital marketing|seo/, title: "Digital Marketing", slug: "digital-marketing-course-training" },
];

function getRecommendedCourse(blog) {
  const text = `${blog.title} ${blog.subtitle || ""} ${blog.tag || ""}`.toLowerCase();
  return courseRecommendations.find(({ match }) => match.test(text)) || {
    title: "Explore our IT courses",
    slug: "",
  };
}

function ArticleContent({ content, headings }) {
  const blocks = content.split(/\n\s*\n/).filter(Boolean);
  let headingIndex = 0;

  return (
    <div className="space-y-5 text-base leading-8 text-slate-700">
      {blocks.map((block, index) => {
        const lines = block.split("\n");
        const heading = getHeading(block);
        if (heading) {
          const body = lines.slice(1).join(" ").replace(/\*\*/g, "").trim();
          const id = headings[headingIndex]?.id;
          headingIndex += 1;
          return (
            <section key={index} id={id} className="scroll-mt-28">
              <h2 className="mb-2 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">{heading}</h2>
              {body && <p>{body}</p>}
            </section>
          );
        }
        if (block.startsWith("```") && block.endsWith("```")) {
          return <pre key={index} className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-6 text-slate-100"><code>{block.slice(3, -3).trim()}</code></pre>;
        }
        if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
          return (
            <ul key={index} className="list-disc space-y-2 pl-6">
              {lines.map((line, lineIndex) => <li key={lineIndex}>{line.replace(/^\s*[-*]\s+/, "")}</li>)}
            </ul>
          );
        }
        return <p key={index} className="whitespace-pre-line">{block.replace(/\*\*/g, "").replace(/^\*(.+)\*$/, "$1")}</p>;
      })}
    </div>
  );
}

export default function BlogDetail() {
  const { slug } = useParams();
  const data = usePageData("blogDetailData", staticBlogDetail);
  const blogs = data?.posts || staticBlogDetail.posts || [];
  const blog = blogs.find((post) => toSlug(post.title) === slug) || blogs.find((post) => post.id === parseInt(slug, 10));
  const [showEnroll, setShowEnroll] = useState(false);
  const content = blog?.content || "";
  const headings = useMemo(
    () => content.split(/\n\s*\n/).map((block, index) => ({ title: getHeading(block), id: `section-${index}-${toSlug(getHeading(block))}` })).filter(({ title }) => title),
    [content]
  );

  usePageMeta({
    ...data.seo,
    title: blog?.seo?.title || blog?.title || "Learning Resources | Trivoxa Technologies",
    description: blog?.seo?.description || blog?.desc || "",
    keywords: blog?.seo?.keywords || blog?.tag || "",
    canonical: blog?.seo?.canonical || (blog ? `https://www.trivoxatechnologies.in/blogs/${toSlug(blog.title)}` : ""),
    ogTitle: blog?.seo?.ogTitle || blog?.title || "",
    ogDescription: blog?.seo?.ogDescription || blog?.desc || "",
    ogImage: blog?.seo?.ogImage || blog?.img || "",
  });

  useSchema(blog ? [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": blog.title,
      "description": blog.seo?.description || blog.desc,
      "image": blog.seo?.ogImage || blog.img,
      "datePublished": blog.date,
      "author": { "@type": "Organization", "name": "Trivoxa Technologies" },
      "publisher": { "@type": "Organization", "name": "Trivoxa Technologies", "url": "https://www.trivoxatechnologies.in" },
      "url": blog.seo?.canonical || `https://www.trivoxatechnologies.in/blogs/${toSlug(blog.title)}`,
      "articleBody": blog.content,
      "keywords": blog.seo?.keywords || blog.tag,
      "timeRequired": blog.read,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivoxatechnologies.in" },
        { "@type": "ListItem", "position": 2, "name": "Learning Resources", "item": "https://www.trivoxatechnologies.in/blogs" },
        { "@type": "ListItem", "position": 3, "name": blog.title, "item": blog.seo?.canonical || `https://www.trivoxatechnologies.in/blogs/${toSlug(blog.title)}` },
      ],
    },
  ] : []);

  useEffect(() => {
    if (!blog) return;
    window.scrollTo(0, 0);
  }, [blog]);

  if (!blog) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Article not found</h1>
        <p className="mt-2 text-slate-600">This learning resource may have been moved or removed.</p>
        <Link to="/blogs" className="mt-5 font-semibold text-indigo-700 hover:underline">Back to Learning Resources</Link>
      </main>
    );
  }

  const related = blogs
    .filter((post) => post.id !== blog.id)
    .sort((a, b) => Number(b.subtitle === blog.subtitle) - Number(a.subtitle === blog.subtitle))
    .slice(0, 3);
  const course = getRecommendedCourse(blog);
  const coursePath = course.slug ? `/courses/${course.slug}` : "/courses";
  const takeaways = headings.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-500">
          <Link to="/" className="hover:text-indigo-700">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link to="/blogs" className="hover:text-indigo-700">Learning Resources</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-slate-700" aria-current="page">{blog.title}</span>
        </nav>

        <header className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">{blog.subtitle || blog.tag}</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">{blog.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{blog.desc}</p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
            {blog.date && <time>{blog.date}</time>}
            {blog.read && <span>{blog.read}</span>}
          </div>
        </header>

        {blog.img && (
          <img
            src={blog.img}
            alt={blog.alt || blog.title}
            className="mt-8 aspect-[16/9] w-full rounded-2xl bg-slate-100 object-cover"
          />
        )}

        <div className="mx-auto mt-9 max-w-3xl">
          <p className="mb-7 text-lg font-medium leading-relaxed text-slate-800">{blog.desc}</p>
          {headings.length >= 3 && (
            <nav aria-label="Table of contents" className="mb-9 rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="font-bold text-slate-900">In this article</h2>
              <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-indigo-700">
                {headings.map(({ id, title }) => <li key={id}><a href={`#${id}`} className="hover:underline">{title}</a></li>)}
              </ol>
            </nav>
          )}
          {content
            ? <ArticleContent content={content} headings={headings} />
            : <p className="text-base leading-8 text-slate-700">{blog.desc}</p>}

          {takeaways.length > 0 && (
            <aside className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
              <h2 className="font-bold text-slate-900">Key takeaways</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                {takeaways.map(({ title, id }) => <li key={id}>{title}</li>)}
              </ul>
            </aside>
          )}

          <section className="mt-10 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-200">Keep building your skills</p>
            <h2 className="mt-2 text-2xl font-bold">Learn {course.title} with practical guidance</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Explore structured training and hands-on learning paths from Trivoxa Technologies.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link to={coursePath} className="rounded-lg bg-orange-700 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-orange-800">View Course</Link>
              <button type="button" onClick={() => setShowEnroll(true)} className="rounded-lg border border-white/60 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Book Free Demo</button>
            </div>
          </section>
        </div>

        {related.length > 0 && (
          <section className="mt-14 border-t border-slate-200 pt-8">
            <h2 className="text-2xl font-bold text-slate-900">{data.relatedHeading || "Related Learning Resources"}</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {related.map((post) => (
                <article key={post.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <Link to={`/blogs/${toSlug(post.title)}`} className="block aspect-[16/10] bg-slate-100">
                    <img src={post.img} alt={post.alt || post.title} loading="lazy" className="h-full w-full object-cover" />
                  </Link>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">{post.subtitle || post.tag}</p>
                    <Link to={`/blogs/${toSlug(post.title)}`} className="mt-2 block font-semibold leading-snug text-slate-900 hover:text-indigo-700">{post.title}</Link>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-600">{post.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      {showEnroll && <EnrollForm courseName={course.title} onClose={() => setShowEnroll(false)} />}
    </div>
  );
}
