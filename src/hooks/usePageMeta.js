import { useEffect } from "react";

const DEFAULT = {
  title: "Trivoxa Technologies | IT Training & Cloud Services",
  description: "Master in-demand tech skills with Trivoxa Technologies. Explore professional training in Full Stack development, UI/UX, cloud computing and more.",
  keywords: "IT training, web development, cloud computing, UI/UX design, digital marketing, Trivoxa",
  ogImage: "https://www.trivoxatechnologies.in/trivoxalogo.png",
  canonical: "https://www.trivoxatechnologies.in/",
};

function setMeta(selector, attr, value) {
  let el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

function ensureMeta(attr, key, value) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

export default function usePageMeta(seo = {}) {
  const title         = seo.title         || DEFAULT.title;
  const description   = seo.description   || DEFAULT.description;
  const keywords      = seo.keywords      || DEFAULT.keywords;
  const ogTitle       = seo.ogTitle       || title;
  const ogDescription = seo.ogDescription || description;
  const ogImage       = seo.ogImage       || DEFAULT.ogImage;
  const canonical     = seo.canonical     || DEFAULT.canonical;

  useEffect(() => {
    document.title = title;
    setMeta('meta[name="title"]',           "content", title);
    setMeta('meta[name="description"]',     "content", description);
    setMeta('meta[name="keywords"]',        "content", keywords);
    ensureMeta("name", "robots", window.location.pathname.startsWith("/admin") ? "noindex, nofollow" : "index, follow");
    ensureMeta("name", "twitter:card", "summary_large_image");
    ensureMeta("name", "twitter:url", canonical);
    ensureMeta("name", "twitter:title", ogTitle);
    ensureMeta("name", "twitter:description", ogDescription);
    ensureMeta("name", "twitter:image", ogImage);
    ensureMeta("name", "twitter:image:alt", `${ogTitle} logo`);
    ensureMeta("property", "og:type", "website");
    ensureMeta("property", "og:url", canonical);
    ensureMeta("property", "og:title", ogTitle);
    ensureMeta("property", "og:description", ogDescription);
    ensureMeta("property", "og:image", ogImage);
    ensureMeta("property", "og:site_name", "Trivoxa Technologies");
    setMeta('meta[property="og:title"]',    "content", ogTitle);
    setMeta('meta[property="og:description"]', "content", ogDescription);
    setMeta('meta[property="og:image"]',    "content", ogImage);
    setMeta('meta[property="og:url"]',      "content", canonical);
    setMeta('meta[name="twitter:title"]',   "content", ogTitle);
    setMeta('meta[name="twitter:description"]', "content", ogDescription);
    setMeta('meta[name="twitter:image"]',   "content", ogImage);
    setMeta('meta[name="twitter:url"]',     "content", canonical);
    setMeta('link[rel="canonical"]',        "href",    canonical);
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, canonical]);
}
