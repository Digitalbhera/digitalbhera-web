import React, { useMemo, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router-dom";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  Link2,
  Check,
  Linkedin,
  Facebook,
  MessageCircle,
  User,
  Home,
  ChevronRight,
  Sparkles,
  Tag,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import TechMotionBackground from "../components/TechMotionBackground";
import { COMPANY, getWhatsAppUrl } from "../data/company";
import { useCms } from "../context/CmsContext";
import { sanitizeHtml } from "../utils/sanitize";

function SmallThumb({ post }) {
  const [err, setErr] = useState(false);
  return (
    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-navy-gradient">
      {!err && post.coverImage ? (
        <img
          src={post.coverImage}
          alt={post.title}
          loading="lazy"
          decoding="async"
          onError={() => setErr(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[10px] font-bold text-amberBrand">
          DB
        </div>
      )}
    </div>
  );
}

function RelatedBlogCard({ post }) {
  const [err, setErr] = useState(false);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
      <Link
        to={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-navy-gradient"
      >
        {!err && post.coverImage ? (
          <img
            src={post.coverImage}
            alt={post.title}
            loading="lazy"
            decoding="async"
            onError={() => setErr(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-5 text-center text-white">
            <span className="font-heading text-sm font-bold">{post.title}</span>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-[#1666BA] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-medium text-slate-400">{post.date}</p>
        <h3 className="mt-1.5 line-clamp-2 font-heading text-base font-bold leading-snug text-[#091836] group-hover:text-[#1666BA]">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <Link
          to={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1666BA] hover:underline"
        >
          <span>Read More</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const { openQuote } = useOutletContext();
  const { cms, publishedPosts } = useCms();
  const [copied, setCopied] = useState(false);
  const [avatarErr, setAvatarErr] = useState(false);
  const [coverErr, setCoverErr] = useState(false);

  const post = cms.posts.find((p) => p.slug === slug) || null;

  const safeHtml = useMemo(() => {
    if (!post?.contentHtml) return "";
    return sanitizeHtml(post.contentHtml);
  }, [post]);

  // Topic counts for right sidebar
  const topicCounts = useMemo(() => {
    return cms.blogCategories.map((cat) => ({
      name: cat,
      count: publishedPosts.filter((p) => p.category === cat).length,
    }));
  }, [cms.blogCategories, publishedPosts]);

  if (!post) {
    return (
      <section className="section-pad bg-surface-light text-center">
        <div className="site-container max-w-xl">
          <h1 className="font-heading text-3xl font-extrabold text-navy-deep">
            Article Not Found
          </h1>
          <p className="mt-3 text-slate-600">
            The blog post you requested does not exist or has been removed.
          </p>
          <Link
            to="/blog"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-deep px-6 py-3 text-sm font-semibold text-white hover:bg-royal"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog Hub
          </Link>
        </div>
      </section>
    );
  }

  const currentIdx = publishedPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? publishedPosts[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < publishedPosts.length - 1
      ? publishedPosts[currentIdx + 1]
      : null;

  const recentPosts = publishedPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 4);
  const relatedPosts = publishedPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const shareUrl = `${COMPANY.domain}/blog/${post.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    author: { "@type": "Person", name: post.author?.name || COMPANY.name },
    publisher: {
      "@type": "Organization",
      name: COMPANY.name,
      logo: { "@type": "ImageObject", url: `${COMPANY.domain}/favicon.svg` },
    },
    mainEntityOfPage: shareUrl,
  };

  return (
    <>
      <SeoHead
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        ogType="article"
        schema={articleSchema}
      />

      {/* ================= 1. CENTERED DARK NAVY HERO BANNER ================= */}
      <section className="relative overflow-hidden bg-[#061326] py-14 text-center text-white sm:py-18">
        <TechMotionBackground variant="footer" />
        <div className="site-container relative z-10 max-w-4xl">
          <span className="inline-block rounded-full bg-[#1666BA] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {post.category}
          </span>
          <h1 className="mt-3 font-heading text-2xl font-extrabold leading-snug text-white sm:text-4xl">
            {post.title}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-blue-200/85"
          >
            <Link to="/" className="inline-flex items-center gap-1 hover:text-amberBrand">
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
            <Link to="/blog" className="hover:text-amberBrand">
              Blog
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
            <span className="line-clamp-1 max-w-xs font-semibold text-amberBrand">
              {post.title}
            </span>
          </nav>
        </div>
      </section>

      {/* ================= 2. TWO-COLUMN EDITORIAL LAYOUT (LEFT ARTICLE + RIGHT SIDEBAR) ================= */}
      <section className="bg-[#F8FAFC] py-12 lg:py-16">
        <div className="site-container grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN (8 COLS): MAIN ARTICLE CARD */}
          <article className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft sm:p-9 lg:col-span-8">
            {/* Article Title & Meta Row */}
            <h2 className="font-heading text-2xl font-extrabold leading-tight text-[#091836] sm:text-3xl">
              {post.title}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#1666BA]" />
                {post.author?.name || "Digital Bhera"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#1666BA]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#1666BA]" />
                {post.readTime || "5 min read"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-royal-soft px-2.5 py-0.5 text-[11px] font-bold text-[#1666BA]">
                <Tag className="h-3 w-3" />
                {post.category}
              </span>
            </div>

            {/* Featured Cover Image */}
            {!coverErr && post.coverImage && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="eager"
                  decoding="async"
                  onError={() => setCoverErr(true)}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            {/* Dark Navy Key Takeaway / Intro Banner (Exact Reference Match) */}
            {post.excerpt && (
              <div className="mt-6 rounded-2xl bg-navy-gradient p-6 text-white shadow-soft sm:p-7">
                <span className="inline-block rounded-full bg-sky-400/20 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
                  Executive Overview • {post.category}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-white sm:text-xl">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
                  {post.excerpt}
                </p>
              </div>
            )}

            {/* Main Sanitized Rich Article Body (Supports Tables, Cards, Lists, Code, Quotes) */}
            {safeHtml ? (
              <div
                className="mt-8 space-y-5 text-[15px] leading-relaxed text-slate-600
                  [&_a]:font-semibold [&_a]:text-[#1666BA] [&_a]:underline
                  [&_blockquote]:my-6 [&_blockquote]:rounded-xl [&_blockquote]:border-l-4 [&_blockquote]:border-[#1666BA] [&_blockquote]:bg-[#EEF4FF] [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:text-sm [&_blockquote]:font-medium [&_blockquote]:text-[#091836]
                  [&_h2]:mt-9 [&_h2]:border-l-4 [&_h2]:border-[#1666BA] [&_h2]:pl-3.5 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-[#091836] sm:[&_h2]:text-2xl
                  [&_h3]:mt-6 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#091836]
                  [&_img]:my-6 [&_img]:w-full [&_img]:rounded-2xl [&_img]:border [&_img]:border-slate-200
                  [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6
                  [&_pre]:my-5 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#061326] [&_pre]:p-4 [&_pre]:text-xs [&_pre]:text-sky-200
                  [&_table]:my-7 [&_table]:w-full [&_table]:overflow-hidden [&_table]:rounded-xl [&_table]:border [&_table]:border-slate-200 [&_table]:text-left [&_table]:text-xs sm:[&_table]:text-sm
                  [&_thead]:bg-[#091836] [&_thead]:text-white
                  [&_th]:px-4 [&_th]:py-3 [&_th]:font-heading [&_th]:font-semibold
                  [&_td]:border-t [&_td]:border-slate-100 [&_td]:px-4 [&_td]:py-3 [&_td]:align-top
                  [&_tbody_tr:nth-child(even)]:bg-[#F8FAFC]
                  [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
                dangerouslySetInnerHTML={{ __html: safeHtml }}
              />
            ) : (
              <div className="mt-8 space-y-8">
                {(post.sections || []).map((sec) => (
                  <section key={sec.id} id={sec.id} className="space-y-3">
                    <h2 className="border-l-4 border-[#1666BA] pl-3.5 font-heading text-xl font-extrabold text-[#091836] sm:text-2xl">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[15px] leading-relaxed text-slate-600"
                      >
                        {para}
                      </p>
                    ))}
                  </section>
                ))}
              </div>
            )}

            {/* Tags Row */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Tags:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Bottom Dark Navy Conversion CTA Banner (Exact Reference Match) */}
            <div className="mt-10 rounded-2xl bg-navy-gradient p-7 text-center text-white shadow-elevated sm:p-9">
              <h3 className="font-heading text-xl font-extrabold sm:text-2xl">
                Ready to Scale Your Business With Digital Bhera?
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-blue-100/85 sm:text-sm">
                Partner with our engineers for high-converting websites, mobile
                apps, SEO growth, and enterprise AI/ML systems built for ROI.
              </p>
              <button
                type="button"
                onClick={() => openQuote(post.category)}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-bold text-[#091836] shadow-md transition hover:-translate-y-0.5 hover:bg-amberBrand sm:text-sm"
              >
                <span>Schedule Your Free Strategy Call</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Share Row (Circular Colored Icons Matching Reference) */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Share this article:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={getWhatsAppUrl(`Check out this article: ${post.title} — ${shareUrl}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:scale-105"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0A66C2] text-white transition hover:scale-105"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy article link"
                  title="Copy Link"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#091836] text-white transition hover:scale-105 hover:bg-royal"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Link2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Author Bio Box */}
            <div className="mt-7 flex flex-col items-start gap-4 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5 sm:flex-row sm:items-center">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#1666BA] bg-navy-gradient">
                {!avatarErr && post.author?.avatar ? (
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    onError={() => setAvatarErr(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-heading text-base font-bold text-amberBrand">
                    {post.author?.initials || "DB"}
                  </div>
                )}
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1666BA]">
                  Written By
                </p>
                <h4 className="font-heading text-base font-bold text-[#091836]">
                  {post.author?.name || "Digital Bhera Editorial"}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {post.author?.bio ||
                    "Engineering, SEO, and AI strategy insights from Digital Bhera."}
                </p>
              </div>
            </div>

            {/* Previous / Next Article Bar */}
            {(prevPost || nextPost) && (
              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
                <div>
                  {prevPost && (
                    <Link
                      to={`/blog/${prevPost.slug}`}
                      className="group block rounded-xl border border-slate-200/70 p-4 transition hover:border-[#1666BA]"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-slate-400">
                        <ArrowLeft className="h-3 w-3" />
                        Previous Article
                      </span>
                      <p className="mt-1 line-clamp-1 font-heading text-xs font-bold text-[#091836] group-hover:text-[#1666BA]">
                        {prevPost.title}
                      </p>
                    </Link>
                  )}
                </div>
                <div className="sm:text-right">
                  {nextPost && (
                    <Link
                      to={`/blog/${nextPost.slug}`}
                      className="group block rounded-xl border border-slate-200/70 p-4 transition hover:border-[#1666BA]"
                    >
                      <span className="inline-flex items-center justify-end gap-1 text-[11px] font-bold uppercase text-slate-400">
                        Next Article
                        <ArrowRight className="h-3 w-3" />
                      </span>
                      <p className="mt-1 line-clamp-1 font-heading text-xs font-bold text-[#091836] group-hover:text-[#1666BA]">
                        {nextPost.title}
                      </p>
                    </Link>
                  )}
                </div>
              </div>
            )}
          </article>

          {/* RIGHT COLUMN (4 COLS): STICKY SIDEBAR (EXACT REFERENCE MATCH) */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            {/* 1. Dark Navy Quote CTA Card with Amber Button */}
            <div className="rounded-2xl bg-navy-gradient p-6 text-center text-white shadow-elevated">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-amberBrand">
                <Sparkles className="h-3 w-3" />
                Free Consultation
              </span>
              <h3 className="mt-3 font-heading text-lg font-extrabold leading-snug">
                Looking to Build a Website, App or AI Solution?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-blue-100/85">
                Get a tailored roadmap, timeline, and transparent quote from
                Digital Bhera within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => openQuote(post.category)}
                className="mt-5 w-full rounded-xl bg-[#FBBF24] px-5 py-3 text-xs font-extrabold text-[#091836] shadow-md transition hover:bg-amberBrand"
              >
                Get a Free Quote →
              </button>
            </div>

            {/* 2. Explore Topics Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
              <h3 className="border-b border-slate-100 pb-3 font-heading text-sm font-extrabold uppercase tracking-wider text-[#091836]">
                Explore Topics
              </h3>
              <ul className="mt-3 divide-y divide-slate-100 text-xs">
                <li className="flex items-center justify-between py-2.5">
                  <Link
                    to="/blog"
                    className="font-semibold text-slate-700 hover:text-[#1666BA]"
                  >
                    All Articles
                  </Link>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                    {publishedPosts.length}
                  </span>
                </li>
                {topicCounts.map((topic) => (
                  <li
                    key={topic.name}
                    className="flex items-center justify-between py-2.5"
                  >
                    <Link
                      to="/blog"
                      className="font-medium text-slate-600 hover:text-[#1666BA]"
                    >
                      {topic.name}
                    </Link>
                    <span className="rounded-full bg-royal-soft px-2.5 py-0.5 text-[11px] font-bold text-[#1666BA]">
                      {topic.count}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Recent Posts Card with Thumbnails */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
              <h3 className="border-b border-slate-100 pb-3 font-heading text-sm font-extrabold uppercase tracking-wider text-[#091836]">
                Recent Posts
              </h3>
              <div className="mt-4 space-y-4">
                {recentPosts.map((rp) => (
                  <Link
                    key={rp.slug}
                    to={`/blog/${rp.slug}`}
                    className="group flex items-start gap-3"
                  >
                    <SmallThumb post={rp} />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-heading text-xs font-bold leading-snug text-[#091836] group-hover:text-[#1666BA]">
                        {rp.title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {rp.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ================= 3. MORE BLOGS YOU'LL LOVE ================= */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-slate-200/70 bg-white py-14">
          <div className="site-container">
            <h2 className="text-center font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
              More Blogs You&apos;ll <span className="text-[#1666BA]">Love</span>
            </h2>
            <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedPosts.map((rel) => (
                <RelatedBlogCard key={rel.slug} post={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}