import React, { useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";
import {
  Home,
  ChevronRight,
  ExternalLink,
  ArrowRight,
  Smartphone,
  Globe,
  BrainCircuit,
  Layers,
  Eye,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import TechMotionBackground from "../components/TechMotionBackground";
import { PROJECT_TYPES } from "../data/portfolio";
import { useCms } from "../context/CmsContext";

const TYPE_META = {
  website: {
    label: "Live Website",
    actionText: "Open Live Website",
    Icon: Globe,
    pillClass: "bg-[#1666BA] text-white",
  },
  "android-app": {
    label: "Android / Mobile App",
    actionText: "View App Details",
    Icon: Smartphone,
    pillClass: "bg-emerald-600 text-white",
  },
  "ai-system": {
    label: "AI & Data System",
    actionText: "View Case Study",
    Icon: BrainCircuit,
    pillClass: "bg-[#091836] text-amberBrand",
  },
  "web-app": {
    label: "Web App / SaaS",
    actionText: "View Project Details",
    Icon: Layers,
    pillClass: "bg-indigo-600 text-white",
  },
};

function ShowcaseTile({ project }) {
  const navigate = useNavigate();
  const [imgErr, setImgErr] = useState(false);

  const meta = TYPE_META[project.projectType] || TYPE_META.website;
  const TypeIcon = meta.Icon;
  const isDirectWebsite =
    project.projectType === "website" &&
    project.liveUrl &&
    project.liveUrl.startsWith("http");

  const handleTileClick = () => {
    if (isDirectWebsite) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
    } else {
      navigate(`/portfolio/${project.id}`);
    }
  };

  return (
    <article
      onClick={handleTileClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleTileClick();
        }
      }}
      aria-label={`${project.title} — ${meta.actionText}`}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1666BA]/40 hover:shadow-elevated"
    >
      {/* Clean Full-Bleed Visual Screenshot Frame (Matching Reference Screenshot) */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
        {!imgErr && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} — ${project.industry}`}
            loading="lazy"
            decoding="async"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${
              project.fallbackGradient || "from-[#0A1A4A] via-[#1D4ED8] to-[#0B2A7A]"
            } p-6 text-center text-white`}
          >
            <TypeIcon className="h-9 w-9 text-amberBrand opacity-90" />
            <p className="mt-3 font-heading text-lg font-bold leading-snug">
              {project.title}
            </p>
            <p className="mt-1 text-xs text-blue-100/80">{project.industry}</p>
          </div>
        )}

        {/* Crisp Top-Left Type Indicator Badge */}
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold shadow-sm ${meta.pillClass}`}
        >
          <TypeIcon className="h-3 w-3" />
          {meta.label}
        </span>

        {/* Smooth Hover Action Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#061326]/95 via-[#061326]/55 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-amberBrand">
            {project.industry || project.category}
          </p>
          <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-white">
            {project.title}
          </h2>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-blue-100/90">
            {project.shortDesc}
          </p>

          <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#091836] shadow">
              {isDirectWebsite ? (
                <>
                  <span>Open Website</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#1666BA]" />
                </>
              ) : (
                <>
                  <span>{meta.actionText}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#1666BA]" />
                </>
              )}
            </span>

            {/* Secondary Details shortcut for websites */}
            {isDirectWebsite && (
              <Link
                to={`/portfolio/${project.id}`}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Eye className="h-3 w-3" />
                Details
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Minimalist Clean Caption Footer (Visible on Mobile & Desktop) */}
      <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate font-heading text-sm font-bold text-[#091836] transition-colors group-hover:text-[#1666BA]">
            {project.title}
          </h3>
          <p className="truncate text-[11.5px] text-slate-500">
            {project.domain || project.industry}
          </p>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#091836] transition-colors group-hover:bg-[#1666BA] group-hover:text-white">
          {isDirectWebsite ? (
            <ExternalLink className="h-3.5 w-3.5" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5" />
          )}
        </span>
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  const { openQuote } = useOutletContext();
  const { cms } = useCms();
  const [activeType, setActiveType] = useState("all");

  const filteredProjects =
    activeType === "all"
      ? cms.projects
      : cms.projects.filter((p) => p.projectType === activeType);

  return (
    <>
      <SeoHead
        title="Portfolio — Websites, Android Apps & AI Case Studies"
        description="Explore Digital Bhera's portfolio of live websites, Android mobile applications, SaaS web apps, and AI/ML platforms."
        path="/portfolio"
      />

      {/* ================= 1. CENTERED DARK NAVY HERO BANNER ================= */}
      <section className="relative overflow-hidden bg-[#061326] py-16 text-center text-white sm:py-20">
        <TechMotionBackground variant="footer" />
        <div className="site-container relative z-10">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Portfolio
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
            <span className="font-semibold text-amberBrand">Portfolio</span>
          </nav>
        </div>
      </section>

      {/* ================= 2. CLEAN WHITE 3-COLUMN VISUAL GALLERY ================= */}
      <section className="bg-white py-14 lg:py-20">
        <div className="site-container">
          {/* Clean Portfolio Type Filter Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {PROJECT_TYPES.map((type) => {
              const count =
                type.id === "all"
                  ? cms.projects.length
                  : cms.projects.filter((p) => p.projectType === type.id).length;
              const active = activeType === type.id;

              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setActiveType(type.id)}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-[#091836] text-white shadow-soft"
                      : "border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#1666BA] hover:text-[#1666BA]"
                  }`}
                >
                  {type.label}{" "}
                  <span
                    className={`ml-1 text-[11px] ${
                      active ? "text-amberBrand" : "text-slate-400"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Smart Hint Line */}
          <p className="mt-4 text-center text-xs text-slate-500">
            Click any <strong>Website</strong> to open it live, or click any{" "}
            <strong>Android App / AI System</strong> to explore its full case
            study &amp; screenshots.
          </p>

          {/* 3-Column Clean Visual Grid Matching Reference */}
          {filteredProjects.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-12 text-center">
              <p className="font-heading text-lg font-bold text-[#091836]">
                No projects in this category yet
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Add new Websites, Android Apps, or AI projects anytime from your
                Admin Portal.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ShowcaseTile key={project.id} project={project} />
              ))}
            </div>
          )}

          {/* Clean Bottom CTA Strip */}
          <div className="mt-16 rounded-3xl bg-navy-gradient p-8 text-white shadow-elevated sm:p-10">
            <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
              <div>
                <p className="font-script text-2xl font-bold text-amberBrand sm:text-3xl">
                  From ideas to digital impact
                </p>
                <h2 className="mt-1 font-heading text-2xl font-extrabold sm:text-3xl">
                  Want to Build a Website, Android App, or AI Product?
                </h2>
                <p className="mt-2 max-w-xl text-sm text-blue-100/85">
                  Share your vision with Digital Bhera and get a custom
                  technical roadmap and milestone quote within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amberBrand px-7 py-3.5 text-sm font-bold text-navy-deep shadow-lg transition hover:-translate-y-0.5 hover:bg-amberBrand-hover hover:text-white"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}