import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import staticD from "../data/blogsData.json";
import useSchema from "../hooks/useSchema";
import usePageData from "../hooks/usePageData";
import usePageMeta from "../hooks/usePageMeta";

const toSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const POSTS_PER_PAGE = 9;

const categories = [
  "Career Guidance",
  "Learning Roadmaps",
  "Programming Tutorials",
  "Interview Preparation",
  "Projects & Practical Learning",
  "AI & Technology",
  "Resume & Job Preparation",
];

function getCategory(post) {
  const text = `${post.title} ${post.subtitle || ""} ${post.tag || ""}`.toLowerCase();
  if (/resume|naukri|linkedin|job preparation/.test(text)) return "Resume & Job Preparation";
  if (/interview/.test(text)) return "Interview Preparation";
  if (/roadmap/.test(text)) return "Learning Roadmaps";
  if (/prompt engineering|generative ai|\bai\b|machine learning/.test(text)) return "AI & Technology";
  if (/project|build|microservices|application|rest api/.test(text)) return "Projects & Practical Learning";
  if (/career|which framework|which should you learn|career perspective/.test(text)) return "Career Guidance";
  return "Programming Tutorials";
}

function ArticleCard({ post }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link to={`/blogs/${toSlug(post.title)}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={post.img}
          alt={post.alt || post.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 hover:scale-[1.02]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{getCategory(post)}</p>
        <h2 className="mt-2 text-lg font-bold leading-snug text-slate-900">
          <Link to={`/blogs/${toSlug(post.title)}`} className="hover:text-indigo-700 focus-visible:outline-indigo-600">
            {post.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">{post.desc}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>{post.read}</span>
          {post.date && <time>{post.date}</time>}
        </div>
        <Link
          to={`/blogs/${toSlug(post.title)}`}
          className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-orange-700 hover:text-orange-800"
        >
          Read Article <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function Blogs() {
  const data = usePageData("blogsData", staticD);
  const posts = useMemo(() => data?.posts || staticD.posts || [], [data]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [activeCategory, setActiveCategory] = useState("All Blogs");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
    const requestedPage = Number.parseInt(searchParams.get("page") || "1", 10);
    setPage(Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1);
  }, [searchParams]);

  const availableCategories = useMemo(
    () => categories.filter((category) => posts.some((post) => getCategory(post) === category)),
    [posts]
  );
  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = activeCategory === "All Blogs" || getCategory(post) === activeCategory;
      const searchableText = `${post.title} ${post.desc} ${post.subtitle || ""} ${post.tag || ""}`.toLowerCase();
      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [activeCategory, posts, search]);

  useEffect(() => setPage(1), [activeCategory, search]);

  usePageMeta({
    ...data.seo,
    h1: "IT Career Blogs, Tutorials and Learning Resources",
    title: "IT Career Blogs, Tutorials & Roadmaps | Trivoxa Technologies",
    description: "Explore IT career roadmaps, programming tutorials, interview questions, practical projects and technology guides for students and working professionals.",
    ogTitle: "IT Career Blogs, Tutorials & Roadmaps | Trivoxa Technologies",
    ogDescription: "IT career roadmaps, programming tutorials, interview questions and practical technology guides.",
    canonical: "https://www.trivoxatechnologies.in/blogs",
  });

  useSchema([
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "name": "Trivoxa Learning Resources",
      "url": "https://www.trivoxatechnologies.in/blogs",
      "description": "Simple technology tutorials, career roadmaps and practical learning guides.",
      "publisher": { "@type": "Organization", "name": "Trivoxa Technologies", "url": "https://www.trivoxatechnologies.in" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trivoxatechnologies.in" },
        { "@type": "ListItem", "position": 2, "name": "Learning Resources", "item": "https://www.trivoxatechnologies.in/blogs" },
      ],
    },
  ]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const visiblePosts = filteredPosts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  const setCategory = (category) => {
    setActiveCategory(category);
    setPage(1);
  };
  const pageSearch = (nextPage) => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("q", search.trim());
    if (nextPage > 1) params.set("page", String(nextPage));
    const query = params.toString();
    return query ? `?${query}` : "";
  };
  const updateSearch = (event) => {
    event.preventDefault();
    const value = search.trim();
    setSearchParams(value ? { q: value } : {});
  };

  return (
    <div className="min-h-screen bg-white">
      <main>
        <section className="bg-gradient-to-b from-indigo-50 to-white py-8 sm:py-12 lg:py-16">
          <div className="page-container max-w-5xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-700">Student Learning Hub</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              IT Career Blogs, Tutorials and Learning Resources
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore simple technology tutorials, career roadmaps, interview questions, practical projects and career guidance from Trivoxa Technologies.
            </p>
            <form onSubmit={updateSearch} role="search" className="mx-auto mt-7 flex max-w-2xl rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm focus-within:ring-2 focus-within:ring-indigo-500">
              <label htmlFor="learning-resource-search" className="sr-only">Search learning resources</label>
              <input
                id="learning-resource-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search tutorials, roadmaps or interview questions..."
                className="min-w-0 flex-1 rounded-lg px-3 py-2.5 text-sm text-slate-900 outline-none"
              />
              <button type="submit" aria-label="Search articles" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700">
                <FiSearch aria-hidden="true" /> <span className="hidden sm:inline">Search</span>
              </button>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0" aria-label="Filter learning resources by category">
            {["All Blogs", ...availableCategories].map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => setCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-5 mt-6 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">Latest Learning Resources</h2>
            <p className="text-sm text-slate-500">{filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}</p>
          </div>

          {visiblePosts.length ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => <ArticleCard key={post.id} post={post} />)}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-14 text-center">
              <h3 className="text-lg font-semibold text-slate-900">No articles match your search</h3>
              <p className="mt-2 text-sm text-slate-600">Try another keyword or choose a different category.</p>
              <button
                type="button"
                onClick={() => { setSearch(""); setSearchParams({}); setCategory("All Blogs"); }}
                className="mt-4 font-semibold text-indigo-700 hover:text-indigo-800"
              >
                Clear filters
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Article pages" className="mt-8 flex items-center justify-center gap-3">
              {page > 1 ? (
                <Link to={`/blogs${pageSearch(page - 1)}`} className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:border-indigo-300 hover:text-indigo-700">
                  Previous
                </Link>
              ) : (
                <span aria-disabled="true" className="rounded-lg border border-slate-200 px-4 py-2 text-sm opacity-40">Previous</span>
              )}
              <span className="text-sm text-slate-600">Page {page} of {totalPages}</span>
              {page < totalPages ? (
                <Link to={`/blogs${pageSearch(page + 1)}`} className="rounded-lg border border-slate-200 px-4 py-2 text-sm hover:border-indigo-300 hover:text-indigo-700">
                  Next
                </Link>
              ) : (
                <span aria-disabled="true" className="rounded-lg border border-slate-200 px-4 py-2 text-sm opacity-40">Next</span>
              )}
            </nav>
          )}
        </section>

        <section className="bg-indigo-50 px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Ready to Start Learning?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Develop practical technical skills with expert-led training, real-world projects and personalized career guidance.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/courses" className="rounded-lg bg-orange-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-orange-800">Explore Courses</Link>
              <Link to="/contact" className="rounded-lg border border-indigo-600 bg-white px-5 py-3 text-center text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100">Book Free Demo</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
