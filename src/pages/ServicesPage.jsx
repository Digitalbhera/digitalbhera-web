import React, { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Globe,
  ShoppingCart,
  Code2,
  Store,
  FileCode2,
  ShoppingBag,
  Network,
  Server,
  Zap,
  Layers,
  Megaphone,
  SearchCheck,
  PenTool,
  Share2,
  Target,
  TrendingUp,
  Palette,
  Smartphone,
  FileImage,
  Users,
  LayoutGrid,
  RefreshCw,
  MousePointerClick,
  TabletSmartphone,
  Cpu,
  AppWindow,
  Gamepad2,
  BrainCircuit,
  Activity,
  BarChart3,
  ShieldAlert,
  Workflow,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import Breadcrumbs from "../components/Breadcrumbs";
import { useCms } from "../context/CmsContext";

const SERVICE_ICONS = {
  Globe,
  ShoppingCart,
  Code2,
  Store,
  FileCode2,
  ShoppingBag,
  Network,
  Server,
  Zap,
  Layers,
  Megaphone,
  SearchCheck,
  PenTool,
  Share2,
  Target,
  TrendingUp,
  Palette,
  Smartphone,
  FileImage,
  Users,
  LayoutGrid,
  RefreshCw,
  MousePointerClick,
  TabletSmartphone,
  Cpu,
  AppWindow,
  Gamepad2,
  BrainCircuit,
  Activity,
  BarChart3,
  ShieldAlert,
  Workflow,
};

const DELIVERY_PILLARS = [
  {
    title: "Discovery-First Architecture",
    desc: "Every build starts with clear KPIs, user flows, and scalable database & cloud planning.",
    Icon: Target,
  },
  {
    title: "Speed & SEO Engineered In",
    desc: "Clean semantic HTML, fast bundle sizes, WebP media, and valid JSON-LD structured markup.",
    Icon: Zap,
  },
  {
    title: "Security & Quality Assurance",
    desc: "Cross-device QA testing, OWASP hardening, and zero-downtime deployment checklists.",
    Icon: ShieldCheck,
  },
  {
    title: "Dedicated Post-Launch Growth",
    desc: "Continuous optimization, analytics tracking, and 24/7 engineering support as you scale.",
    Icon: Clock,
  },
];

export default function ServicesPage() {
  const { openQuote } = useOutletContext();
  const { cms, publishedPosts } = useCms();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServices =
    activeCategory === "all"
      ? cms.services
      : cms.services.filter((s) => s.categoryId === activeCategory);

  return (
    <>
      <SeoHead
        title="Our Services — Web, Mobile, Digital Marketing & AI/ML Solutions"
        description="Explore specialized services at Digital Bhera: Web Development, E-commerce, Web Design, Mobile Apps, SEO, Digital Marketing, and AI/ML & Data Engineering."
        path="/services"
      />

      <section className="bg-navy-gradient py-16 text-white lg:py-22">
        <div className="site-container">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amberBrand">
              <Sparkles className="h-3.5 w-3.5" />
              {cms.services.length} Specialized Digital Solutions
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold sm:text-5xl">
              Dream It. Build It.{" "}
              <span className="text-amberBrand">Succeed.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-blue-100/90 sm:text-lg">
              From pixel-faithful web design and enterprise e-commerce to
              cross-platform mobile apps, SEO campaigns, and production AI/ML—explore
              how Digital Bhera powers modern brands.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-light">
        <div className="site-container">
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                activeCategory === "all"
                  ? "bg-navy-deep text-white shadow-soft"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-royal hover:text-royal"
              }`}
            >
              All Services ({cms.services.length})
            </button>
            {cms.serviceCategories.map((cat) => {
              const count = cms.services.filter(
                (s) => s.categoryId === cat.id
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                    activeCategory === cat.id
                      ? "bg-royal text-white shadow-soft"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-royal hover:text-royal"
                  }`}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((srv) => {
              const Icon = SERVICE_ICONS[srv.icon] || Globe;
              return (
                <article
                  key={srv.slug}
                  className="group flex flex-col justify-between rounded-card border border-slate-200/80 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-elevated"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-soft text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-surface-light px-3 py-1 text-[11px] font-bold text-slate-600">
                        {srv.categoryLabel}
                      </span>
                    </div>

                    <h2 className="mt-5 font-heading text-xl font-bold text-navy-deep">
                      {srv.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {srv.shortDesc}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {(srv.highlights || []).map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-royal" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-royal transition-all group-hover:gap-2.5"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openQuote(srv.title)}
                      className="text-xs font-semibold text-slate-500 hover:text-navy-deep hover:underline"
                    >
                      Get Quote
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              OUR GUARANTEE
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy-deep sm:text-4xl">
              How We <span className="text-royal">Deliver Results</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_PILLARS.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="rounded-card border border-slate-200/80 bg-surface-light p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-soft"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-soft text-royal">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy-deep">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-light">
        <div className="site-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                INSIGHTS &amp; GUIDES
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy-deep">
                Latest From Our <span className="text-royal">Blog</span>
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline"
            >
              View All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {publishedPosts.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-card border border-slate-200/80 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-elevated"
              >
                <div>
                  <span className="rounded-full bg-royal-soft px-3 py-1 text-[11px] font-bold text-royal">
                    {post.category}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy-deep">
                    <Link to={`/blog/${post.slug}`} className="hover:text-royal">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>{post.readTime}</span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="font-bold text-royal hover:underline"
                  >
                    Read Article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-gradient py-16 text-white">
        <div className="site-container flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
          <div>
            <h2 className="font-heading text-3xl font-extrabold">
              Have a Custom Requirement in Mind?
            </h2>
            <p className="mt-2 text-blue-100/85">
              Tell us your business objectives and we&apos;ll prepare a custom
              architecture &amp; pricing proposal within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuote()}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amberBrand px-8 py-4 text-sm font-bold text-navy-deep shadow-lg transition hover:bg-amberBrand-hover hover:text-white"
          >
            Request a Free Quote
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </>
  );
}