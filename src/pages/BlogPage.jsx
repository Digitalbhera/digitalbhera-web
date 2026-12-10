import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  User,
  Home,
  Search,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import TechMotionBackground from "../components/TechMotionBackground";
import { useCms } from "../context/CmsContext";

const POSTS_PER_PAGE = 6;

function BlogCardCover({ post }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E6ECF5]">
      {!imgErr && post.coverImage ? (
        <img
          src={post.coverImage}
          alt={post.title}
          loading="lazy"
          decoding="async"
          onError={() => setImgErr(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#E2EBF8] to-[#CFDDF2]" />
      )}

      {/* Bright Blue Top-Left Pill Badge Matching Reference */}
      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#1666BA] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
        {post.category || "ALL"}
      </span>
    </div>
  );
}

export default function BlogPage() {
  const { cms, publishedPosts } = useCms();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = ["All", ...cms.blogCategories];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedPosts.filter((post) => {
      const matchCat =
        activeCategory === "All" || post.category === activeCategory;
      const matchSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.excerpt || "").toLowerCase().includes(q) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [publishedPosts, searchQuery, activeCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  return (
    <>
      <SeoHead
        title="Our Blog & Insights — Tech Trends, Web, SEO & AI/ML"
        description="Explore tech insights, modern web architecture, AI/ML guides, and digital transformation articles from Digital Bhera."
        path="/blog"
      />

      {/* ================= 1. CENTERED DARK NAVY HERO BANNER ================= */}
      <section className="relative overflow-hidden bg-[#061326] py-16 text-center text-white sm:py-20">
        <TechMotionBackground variant="footer" />
        <div className="site-container relative z-10">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Our Blog &amp; Insights
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-blue-200/90 sm:text-sm"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 transition-colors hover:text-amberBrand"
            >
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
            <span className="font-semibold text-amberBrand">Blog</span>
          </nav>
        </div>
      </section>

      {/* ================= 2. EXPLORE TECH INSIGHTS & CLEAN 3-COL GRID ================= */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="site-container">
          {/* Centered Section Header Matching Reference */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-slate-300" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                OUR LATEST ARTICLES &amp; INSIGHTS
              </span>
              <span className="h-[1.5px] w-7 bg-slate-300" />
            </div>

            <h2 className="mt-3 font-heading text-3xl font-extrabold text-[#091836] sm:text-4xl">
              Explore Tech Insights &amp;{" "}
              <span className="text-[#1666BA]">Industry Trends</span>
            </h2>

            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#1666BA]" />

            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Stay updated with the latest in modern web development, AI/ML
              architecture, search engine strategies, and digital transformation
              from the experts at Digital Bhera.
            </p>
          </div>

          {/* Subtle Filter & Search Row */}
          <div className="mt-9 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    activeCategory === cat
                      ? "bg-[#1666BA] text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#1666BA] hover:text-[#1666BA]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search articles..."
                className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs text-[#091836] outline-none focus:border-[#1666BA]"
              />
            </div>
          </div>

          {/* 3-Column Clean White Card Grid */}
          {paginatedPosts.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-soft">
              <h3 className="font-heading text-lg font-bold text-[#091836]">
                No articles found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try another category or publish a new post from the Admin Portal.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {paginatedPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
                >
                  <Link to={`/blog/${post.slug}`} className="block">
                    <BlogCardCover post={post} />
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    {/* Small Blue Icon Author + Date Meta Row */}
                    <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-medium text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-[#1666BA]" />
                        {post.author?.name || "Digital Bhera"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#1666BA]" />
                        {post.date}
                      </span>
                    </div>

                    <h3 className="mt-3 line-clamp-2 font-heading text-base font-bold leading-snug text-[#091836] transition-colors group-hover:text-[#1666BA] sm:text-[17px]">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="mt-2.5 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-500 sm:text-[13px]">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 pt-2">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1666BA] transition-all group-hover:gap-2.5"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Numbered Pagination Matching Reference */}
          <div className="mt-12 flex items-center justify-center gap-2">
            {safePage > 1 && (
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-[#1666BA] hover:text-[#1666BA]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
            )}

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setCurrentPage(num)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold transition ${
                  num === safePage
                    ? "bg-[#1666BA] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-[#1666BA] hover:text-[#1666BA]"
                }`}
              >
                {num}
              </button>
            ))}

            {safePage < totalPages && (
              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-[#1666BA] hover:text-[#1666BA]"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}