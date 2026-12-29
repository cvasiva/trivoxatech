const fs = require("fs");
const path = require("path");

const BUILD_DIR = path.join(__dirname, "../build");
const DATA_DIR  = path.join(__dirname, "../src/data");
const PUBLIC_DIR = path.join(__dirname, "../public");

// Map route → data file key
const ROUTES = {
  "/":              "homeData",
  "/about":        "aboutData",
  "/courses":      "coursesData",
  "/services":     "servicesData",
  "/contact":      "contactData",
  "/blogs":        "blogsData",
  "/portfolio":    "portfolioData",
  "/careers":      "careersData",
  "/servicesquote":"servicesQuoteData",
};

const STATIC_ROUTES = [
  "/", "/about", "/courses", "/services", "/contact", "/blogs",
  "/careers", "/portfolio", "/sitemap", "/servicesquote",
  "/placements/placed-students", "/placements/assistance", "/student-reviews",
  "/work-support/java-full-stack", "/work-support/python-full-stack",
  "/work-support/mern-full-stack", "/work-support/mean-full-stack",
  "/work-support/playwright", "/career-assistance/counseling",
  "/career-assistance/interview-preparation", "/career-assistance/mock-interviews",
  "/career-assistance/resume-writing", "/career-assistance/naukri-optimization",
  "/career-assistance/linkedin-optimization",
];

function readSeo(key) {
  const file = path.join(DATA_DIR, `${key}.json`);
  if (!fs.existsSync(file)) return null;
  try { return JSON.parse(fs.readFileSync(file, "utf8")).seo || null; } catch { return null; }
}

function esc(str) {
  return (str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function injectMeta(html, seo) {
  const title         = seo.title         || "";
  const description   = seo.description   || "";
  const keywords      = seo.keywords      || "";
  const ogTitle       = seo.ogTitle       || title;
  const ogDescription = seo.ogDescription || description;
  const ogImage       = seo.ogImage       || "https://www.trivoxatechnologies.in/trivoxalogo.png";
  const canonical     = seo.canonical     || "";

  html = html.replace(/(<title[^>]*>)[^<]*(<\/title>)/, `$1${esc(title)}$2`);

  const pairs = [
    [/(<meta\s[^>]*name="title"[^>]*content=")[^"]*(")/i,               esc(title)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*name="title")/i,               esc(title)],
    [/(<meta\s[^>]*name="description"[^>]*content=")[^"]*(")/i,         esc(description)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*name="description")/i,         esc(description)],
    [/(<meta\s[^>]*name="keywords"[^>]*content=")[^"]*(")/i,            esc(keywords)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*name="keywords")/i,            esc(keywords)],
    [/(<meta\s[^>]*property="og:title"[^>]*content=")[^"]*(")/i,        esc(ogTitle)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*property="og:title")/i,        esc(ogTitle)],
    [/(<meta\s[^>]*property="og:description"[^>]*content=")[^"]*(")/i,  esc(ogDescription)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*property="og:description")/i,  esc(ogDescription)],
    [/(<meta\s[^>]*property="og:image"[^>]*content=")[^"]*(")/i,        esc(ogImage)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*property="og:image")/i,        esc(ogImage)],
    [/(<meta\s[^>]*property="og:url"[^>]*content=")[^"]*(")/i,          esc(canonical)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*property="og:url")/i,          esc(canonical)],
    [/(<meta\s[^>]*name="twitter:title"[^>]*content=")[^"]*(")/i,       esc(ogTitle)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*name="twitter:title")/i,       esc(ogTitle)],
    [/(<meta\s[^>]*name="twitter:description"[^>]*content=")[^"]*(")/i, esc(ogDescription)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*name="twitter:description")/i, esc(ogDescription)],
    [/(<meta\s[^>]*name="twitter:image"[^>]*content=")[^"]*(")/i,       esc(ogImage)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*name="twitter:image")/i,       esc(ogImage)],
    [/(<meta\s[^>]*name="twitter:url"[^>]*content=")[^"]*(")/i,         esc(canonical)],
    [/(<meta\s[^>]*content=")[^"]*("[^>]*name="twitter:url")/i,         esc(canonical)],
    [/(<link\s[^>]*rel="canonical"[^>]*href=")[^"]*(")/i,               esc(canonical)],
    [/(<link\s[^>]*href=")[^"]*("[^>]*rel="canonical")/i,               esc(canonical)],
  ];

  for (const [re, val] of pairs) {
    html = html.replace(re, `$1${val}$2`);
  }
  return html;
}

function toSlug(title) {
  return String(title || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getDynamicRoutes() {
  const routes = [];
  const courseHubPath = path.join(DATA_DIR, "courseHubData.json");
  if (fs.existsSync(courseHubPath)) {
    try {
      const courseHub = JSON.parse(fs.readFileSync(courseHubPath, "utf8"));
      for (const course of courseHub.courses || []) {
        if (course.title) routes.push(`/courses/${course.slug || toSlug(course.title)}`);
      }
    } catch {}
  }
  const blogsPath = path.join(DATA_DIR, "blogsData.json");
  if (fs.existsSync(blogsPath)) {
    try {
      const blogs = JSON.parse(fs.readFileSync(blogsPath, "utf8"));
      for (const post of blogs.posts || []) {
        if (post.title) routes.push(`/blogs/${toSlug(post.title)}`);
      }
    } catch {}
  }
  return [...new Set(routes)];
}

function writeRouteHtml(route, baseHtml) {
  const dir = path.join(BUILD_DIR, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), baseHtml, "utf8");
}

function writeSitemap(routes) {
  const urls = routes.map((route) => {
    const isHome = route === "/";
    return `  <url>\n    <loc>https://www.trivoxatechnologies.in${route === "/" ? "/" : route}</loc>\n    <changefreq>${isHome ? "weekly" : "monthly"}</changefreq>\n    <priority>${isHome ? "1.0" : "0.7"}</priority>\n  </url>`;
  }).join("\n");
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(BUILD_DIR, "sitemap.xml"), sitemap, "utf8");
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemap, "utf8");
}

const DYNAMIC_COURSE_SEO = JSON.parse(
  fs.readFileSync(path.join(DATA_DIR, "courseSeoBySlug.json"), "utf8"),
);
const BLOG_DETAIL_DATA = JSON.parse(
  fs.readFileSync(path.join(DATA_DIR, "blogDetailData.json"), "utf8"),
);
const STATIC_ROUTE_SEO = JSON.parse(
  fs.readFileSync(path.join(DATA_DIR, "staticRouteSeo.json"), "utf8"),
);

const baseHtml = fs.readFileSync(path.join(BUILD_DIR, "index.html"), "utf8");

for (const [route, key] of Object.entries(ROUTES)) {
  const seo = readSeo(key);
  if (!seo) { console.log(`⚠️  No seo block found for ${key}, skipping ${route}`); continue; }

  const dir = path.join(BUILD_DIR, route);
  fs.mkdirSync(dir, { recursive: true });
  const html = injectMeta(baseHtml, seo);
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
  console.log(`✅  ${route}/index.html → "${seo.title}"`);
}

for (const [route, seo] of Object.entries(STATIC_ROUTE_SEO)) {
  const html = injectMeta(baseHtml, {
    ...seo,
    ogTitle: seo.ogTitle || seo.title,
    ogDescription: seo.ogDescription || seo.description,
  });
  writeRouteHtml(route, html);
  console.log(`✅  ${route}/index.html → "${seo.title}"`);
}

const dynamicRoutes = getDynamicRoutes();
for (const route of dynamicRoutes) {
  const slug = route.split("/").filter(Boolean).pop();
  const courseSeo = DYNAMIC_COURSE_SEO[slug];
  const blog = route.startsWith("/blogs/")
    ? (BLOG_DETAIL_DATA.posts || []).find((post) => toSlug(post.title) === slug)
    : null;
  const blogSeo = blog && {
    title: blog.seo?.title || blog.title,
    description: blog.seo?.description || blog.desc || "",
    keywords: blog.seo?.keywords || blog.tag || "",
    ogTitle: blog.seo?.ogTitle || blog.title,
    ogDescription: blog.seo?.ogDescription || blog.desc || "",
    ogImage: blog.seo?.ogImage || blog.img || "",
    canonical: blog.seo?.canonical || `https://www.trivoxatechnologies.in${route}`,
  };
  const seo = courseSeo ? {
    title: courseSeo.title,
    description: courseSeo.description,
    keywords: courseSeo.keywords,
    ogTitle: courseSeo.title,
    ogDescription: courseSeo.description,
    ogImage: "https://www.trivoxatechnologies.in/trivoxalogo.png",
    canonical: `https://www.trivoxatechnologies.in${route}`,
  } : blogSeo;
  const html = seo ? injectMeta(baseHtml, seo) : baseHtml;
  writeRouteHtml(route, html);
  console.log(`✅  ${route}/index.html`);
}

writeSitemap([...STATIC_ROUTES, ...dynamicRoutes]);

console.log("✅  SEO postbuild complete.");
