import React, { useState } from "react";
import { Link, useOutletContext, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Smartphone,
  Globe,
  BrainCircuit,
  Layers,
  CheckCircle2,
  Building2,
  Clock,
  Sparkles,
  Download,
  Home,
  ChevronRight,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import TechMotionBackground from "../components/TechMotionBackground";
import { useCms } from "../context/CmsContext";

const TYPE_LABELS = {
  website: { label: "Website", Icon: Globe },
  "android-app": { label: "Android / Mobile App", Icon: Smartphone },
  "ai-system": { label: "AI & Data System", Icon: BrainCircuit },
  "web-app": { label: "Web App / SaaS", Icon: Layers },
};

export default function PortfolioDetailPage() {
  const { id } = useParams();
  const { openQuote, openAppointment } = useOutletContext();
  const { cms } = useCms();

  const project = cms.projects.find((p) => p.id === id) || null;
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [imgErr, setImgErr] = useState(false);

  if (!project) {
    return (
      <section className="section-pad bg-surface-light text-center">
        <div className="site-container max-w-xl">
          <h1 className="font-heading text-3xl font-extrabold text-navy-deep">
            Project Not Found
          </h1>
          <p className="mt-3 text-slate-600">
            The portfolio project you requested does not exist or has been removed.
          </p>
          <Link
            to="/portfolio"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-deep px-6 py-3 text-sm font-semibold text-white hover:bg-royal"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
      </section>
    );
  }

  const typeInfo = TYPE_LABELS[project.projectType] || TYPE_LABELS.website;
  const TypeIcon = typeInfo.Icon;
  const isAndroid = project.projectType === "android-app";
  const gallery =
    Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : project.image
      ? [project.image]
      : [];
  const activeImage = gallery[activeImgIdx] || project.image;

  const relatedProjects = cms.projects
    .filter((p) => p.id !== project.id)
    .sort((a, b) =>
      a.projectType === project.projectType && b.projectType !== project.projectType
        ? -1
        : 1
    )
    .slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${project.title} — ${typeInfo.label} Portfolio`}
        description={project.shortDesc}
        path={`/portfolio/${project.id}`}
      />

      {/* ================= 1. HERO HEADER ================= */}
      <section className="relative overflow-hidden bg-[#061326] py-16 text-white lg:py-20">
        <TechMotionBackground variant="footer" />
        <div className="site-container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-blue-200/90 sm:text-sm"
          >
            <Link to="/" className="inline-flex items-center gap-1 hover:text-amberBrand">
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
            <Link to="/portfolio" className="hover:text-amberBrand">
              Portfolio
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300/60" />
            <span className="font-semibold text-amberBrand">{project.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amberBrand px-3.5 py-1 text-xs font-bold text-navy-deep">
                  <TypeIcon className="h-3.5 w-3.5" />
                  {typeInfo.label}
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                  {project.category}
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-sky-400">
                {project.industry}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100/90">
                {project.shortDesc}
              </p>

              {/* Action CTAs */}
              <div className="mt-8 flex flex-wrap gap-3.5">
                {isAndroid && project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-600"
                  >
                    <Download className="h-4 w-4" />
                    Get App / Play Store
                  </a>
                )}

                {project.liveUrl && project.liveUrl.startsWith("http") && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-royal-gradient px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => openQuote(`Build similar to ${project.title}`)}
                  className="inline-flex items-center gap-2 rounded-full bg-amberBrand px-6 py-3.5 text-sm font-bold text-navy-deep shadow-lg transition hover:-translate-y-0.5 hover:bg-amberBrand-hover hover:text-white"
                >
                  Build Something Similar
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Project Quick Specs Card */}
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md lg:col-span-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
                PROJECT SNAPSHOT
              </p>
              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
                  <dt className="inline-flex items-center gap-2 text-blue-200">
                    <Building2 className="h-4 w-4 text-amberBrand" />
                    Client
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {project.client || "Enterprise Client"}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
                  <dt className="inline-flex items-center gap-2 text-blue-200">
                    <TypeIcon className="h-4 w-4 text-amberBrand" />
                    Platform
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {typeInfo.label}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="inline-flex items-center gap-2 text-blue-200">
                    <Clock className="h-4 w-4 text-amberBrand" />
                    Delivery
                  </dt>
                  <dd className="text-right font-semibold text-white">
                    {project.timeline || "8 Weeks"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. VISUAL SHOWCASE & GALLERY ================= */}
      <section className="bg-white py-16">
        <div className="site-container">
          <div className="mx-auto max-w-4xl">
            <div
              className={`overflow-hidden border border-slate-200 shadow-elevated ${
                isAndroid
                  ? "mx-auto max-w-2xl rounded-[32px] border-[10px] border-[#091836] bg-[#091836]"
                  : "rounded-3xl bg-slate-100"
              }`}
            >
              {!imgErr && activeImage ? (
                <img
                  src={activeImage}
                  alt={project.title}
                  onError={() => setImgErr(true)}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : (
                <div
                  className={`flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br ${
                    project.fallbackGradient || "from-navy-deep via-royal to-navy-mid"
                  } p-10 text-center text-white`}
                >
                  <TypeIcon className="h-14 w-14 text-amberBrand" />
                  <p className="mt-4 font-heading text-2xl font-bold">
                    {project.title}
                  </p>
                  <p className="mt-1 text-sm text-blue-100">{project.industry}</p>
                </div>
              )}
            </div>

            {/* Thumbnail Switcher when multiple screenshots exist */}
            {gallery.length > 1 && (
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => {
                      setImgErr(false);
                      setActiveImgIdx(idx);
                    }}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      idx === activeImgIdx
                        ? "border-royal ring-2 ring-royal/30"
                        : "border-slate-200 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Screenshot ${idx + 1}`}
                      className="h-16 w-24 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Challenge & Solution 2-Column Breakdown */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7 sm:p-8">
              <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700">
                01 • THE CHALLENGE
              </span>
              <h2 className="mt-4 font-heading text-xl font-bold text-navy-deep">
                Problem Statement
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {project.challenge ||
                  "Delivering a fast, scalable, user-friendly digital experience tailored to modern customer expectations."}
              </p>
            </div>

            <div className="rounded-3xl border border-royal/20 bg-royal-soft/60 p-7 sm:p-8">
              <span className="inline-block rounded-full bg-royal px-3 py-1 text-xs font-bold text-white">
                02 • OUR SOLUTION
              </span>
              <h2 className="mt-4 font-heading text-xl font-bold text-navy-deep">
                Engineering Architecture
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {project.solution || project.shortDesc}
              </p>
            </div>
          </div>

          {/* Features + Measurable Impact + Tech Stack */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Key Features */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft lg:col-span-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-royal" />
                <h2 className="font-heading text-xl font-bold text-navy-deep">
                  Key Features Built
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {(project.features?.length > 0
                  ? project.features
                  : [
                      "Custom responsive UI/UX design system",
                      "Secure cloud API & database architecture",
                      "Performance & SEO optimization",
                      "Post-launch monitoring & 24/7 support",
                    ]
                ).map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Results & Tech Stack */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {project.results?.length > 0 && (
                <div className="rounded-3xl bg-navy-gradient p-7 text-white shadow-elevated">
                  <h2 className="font-heading text-xl font-bold text-white">
                    Measurable Business Impact
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.results.map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-3 text-sm text-blue-100"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amberBrand" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7">
                <h2 className="font-heading text-lg font-bold text-navy-deep">
                  Technology Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(project.techStack || []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-navy-deep shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. MORE PORTFOLIO PROJECTS ================= */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-slate-100 bg-[#F8FAFC] py-16">
          <div className="site-container">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-heading text-2xl font-extrabold text-navy-deep sm:text-3xl">
                More <span className="text-royal">Portfolio Work</span>
              </h2>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline"
              >
                All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProjects.map((rel) => {
                const relIsWeb =
                  rel.projectType === "website" &&
                  rel.liveUrl &&
                  rel.liveUrl.startsWith("http");
                return (
                  <div
                    key={rel.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-elevated"
                  >
                    <div>
                      <span className="rounded-full bg-royal-soft px-3 py-1 text-[11px] font-bold text-royal">
                        {TYPE_LABELS[rel.projectType]?.label || rel.category}
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-navy-deep">
                        {rel.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                        {rel.shortDesc}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold">
                      <Link
                        to={`/portfolio/${rel.id}`}
                        className="text-royal hover:underline"
                      >
                        View Details →
                      </Link>
                      {relIsWeb && (
                        <a
                          href={rel.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-navy-deep"
                        >
                          Live Site
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => openAppointment(`Discussion about ${project.title}`)}
                className="inline-flex items-center gap-2 rounded-full bg-[#091836] px-7 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-royal"
              >
                Schedule a Free Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}