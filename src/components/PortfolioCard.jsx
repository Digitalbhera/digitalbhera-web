import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Eye, Globe, ArrowRight, Smartphone } from "lucide-react";

export default function PortfolioCard({ project, onQuickView }) {
  const [imgError, setImgError] = useState(false);

  const isWebsite =
    project.projectType === "website" &&
    project.liveUrl &&
    project.liveUrl.startsWith("http");
  const isAndroid = project.projectType === "android-app";

  return (
    <article className="glass-portfolio-card group flex h-full flex-col overflow-hidden rounded-3xl shadow-glass transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/40">
      {/* Browser / Device Header Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#071234]/90 px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
          {isAndroid ? (
            <Smartphone className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          ) : (
            <Globe className="h-3.5 w-3.5 shrink-0 text-sky-400" />
          )}
          <span className="truncate font-mono text-[11px]">{project.domain}</span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live
        </span>
      </div>

      {/* Preview Image / Graceful Brand Gradient Fallback */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
        {!imgError && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} — ${project.industry}`}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${
              project.fallbackGradient || "from-navy-deep via-royal to-navy-mid"
            } p-6 text-center`}
          >
            <div className="mb-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2 font-mono text-xs text-sky-200 backdrop-blur-sm">
              {project.domain}
            </div>
            <p className="font-heading text-lg font-bold text-white/95">
              {project.title}
            </p>
            <p className="mt-1 text-xs text-blue-200/80">{project.industry}</p>
          </div>
        )}

        <span
          className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${
            project.badgeColor ||
            "border-sky-400/30 bg-sky-500/20 text-sky-200"
          }`}
        >
          {project.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-white transition-colors group-hover:text-sky-300">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-sky-400">
          {project.industry}
        </p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300">
          {project.shortDesc}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {(project.techStack || []).map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-blue-100"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Smart Footer Action Bar */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          {onQuickView ? (
            <button
              type="button"
              onClick={() => onQuickView(project)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-amberBrand"
            >
              <Eye className="h-4 w-4" />
              Case Details
            </button>
          ) : (
            <Link
              to={`/portfolio/${project.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-amberBrand"
            >
              <Eye className="h-4 w-4" />
              Details
            </Link>
          )}

          {isWebsite ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-amberBrand"
            >
              <span>Visit Live Site</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          ) : (
            <Link
              to={`/portfolio/${project.id}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amberBrand transition-colors hover:text-sky-300"
            >
              <span>{isAndroid ? "View App Details" : "View Case Study"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}