import React, { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Award,
  Briefcase,
  Star,
  ArrowRight,
  CheckCircle2,
  Headphones,
  ShieldCheck,
  Shield,
  Laptop,
  Code2,
  Server,
  Zap,
  ThumbsUp,
  Palette,
  Globe,
  Layers,
  ShoppingCart,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Phone,
  Sparkles,
  Users,
  Rocket,
  FolderOpen,
  Settings,
  FileText,
  BarChart2,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import PortfolioCard from "../components/PortfolioCard";
import FaqAccordion from "../components/FaqAccordion";
import TechMotionBackground from "../components/TechMotionBackground";
import { COMPANY } from "../data/company";
import { HOME_FEATURED_SERVICES } from "../data/services";
import { TEAM_MEMBERS } from "../data/team";
import { useCms } from "../context/CmsContext";
import { useCountUp } from "../hooks/useCountUp";
import { useScrollReveal } from "../hooks/useScrollReveal";

const HERO_COMPACT_PHRASES = [
  "Professional Web",
  "AI & Machine Learning",
  "Custom Software",
  "Scalable Digital",
];

const ICON_MAP = {
  Award,
  Briefcase,
  Star,
  Headphones,
  ShieldCheck,
  Shield,
  Laptop,
  Code2,
  Server,
  Zap,
  ThumbsUp,
  Palette,
  Globe,
  Layers,
  ShoppingCart,
  BrainCircuit,
  Settings,
  FileText,
};

function HeroStatItem({ stat }) {
  const { ref, displayValue } = useCountUp(stat.value, {
    duration: 1500,
    decimals: stat.decimals || 0,
  });

  const HeroIcon =
    stat.id === "years"
      ? Settings
      : stat.id === "projects"
      ? FileText
      : Star;

  return (
    <div ref={ref} className="flex items-center gap-3.5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.08] text-white backdrop-blur-sm">
        <HeroIcon className="h-4 w-4" />
      </div>
      <div>
        <p className="font-heading text-2xl font-extrabold leading-none text-[#1DA1F2] sm:text-[26px]">
          {displayValue}
          {stat.suffix}
        </p>
        <p className="mt-1 text-xs font-medium text-slate-300">{stat.label}</p>
      </div>
    </div>
  );
}

function CollageAvatar({ member, className = "" }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border-4 border-white bg-navy-gradient shadow-elevated ${className}`}
    >
      {!imgErr && member?.image ? (
        <img
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          loading="lazy"
          onError={() => setImgErr(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-white">
          <span className="font-heading text-2xl font-extrabold text-amberBrand">
            {member?.initials || "DB"}
          </span>
          <span className="mt-1 text-[11px] font-medium text-blue-100">
            {member?.name}
          </span>
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const { openQuote, openAppointment } = useOutletContext();
  const { cms } = useCms();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [workspaceErr, setWorkspaceErr] = useState(false);

  const aboutReveal = useScrollReveal();
  const servicesReveal = useScrollReveal();
  const whyReveal = useScrollReveal();
  const portfolioReveal = useScrollReveal();
  const faqReveal = useScrollReveal();

  const featuredList = cms.projects.filter((p) => p.featured);
  const featuredProjects =
    featuredList.length > 0 ? featuredList : cms.projects;
  const totalSlides = Math.max(featuredProjects.length, 1);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % HERO_COMPACT_PHRASES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % totalSlides);
  const prevSlide = () =>
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);

  const visibleCount = Math.min(3, featuredProjects.length);
  const visibleProjects = Array.from({ length: visibleCount }, (_, i) => {
    return featuredProjects[(slideIdx + i) % featuredProjects.length];
  }).filter(Boolean);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: COMPANY.homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Software, Web Development & AI Solutions Company"
        description="Digital Bhera transforms your ideas into products — Custom Website Development, Web Design, E-commerce, Mobile Apps, SEO & AI/ML Engineering from Bhera, Pakistan."
        path="/"
        schema={faqSchema}
      />

      {/* ================= SECTION 1: SLEEK LEFT-ALIGNED HERO + MOVING AI SYSTEM ================= */}
      <section className="relative overflow-hidden bg-[#061326] py-16 text-white sm:py-20 lg:py-24">
        <TechMotionBackground variant="hero" />

        <div className="site-container relative z-10">
          <div className="max-w-2xl text-left">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-200 sm:text-xs">
              <span className="h-[2px] w-7 bg-[#1DA1F2]" />
              SOFTWARE &amp; AI DEVELOPMENT COMPANY IN BHERA
            </p>

            <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              We Build Your{" "}
              <span
                key={phraseIdx}
                className="text-[#F5A623] transition-opacity duration-500"
              >
                {HERO_COMPACT_PHRASES[phraseIdx]}
              </span>
              <br />
              <span className="relative inline-block pb-2.5">
                Presence in Digital World.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 14"
                  fill="none"
                  className="pointer-events-none absolute -bottom-0.5 left-0 w-[62%] max-w-[240px]"
                >
                  <path
                    d="M2 10.5C68 5.2 155 3.4 258 4.2"
                    stroke="#F5A623"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              We craft custom websites, AI systems, robust software, and
              scalable digital solutions tailored to accelerate your business
              growth.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-5">
              {COMPANY.stats.map((stat) => (
                <HeroStatItem key={stat.id} stat={stat} />
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#F5A623] hover:bg-white/10"
              >
                <FolderOpen className="h-4 w-4 text-slate-200 transition-colors group-hover:text-[#F5A623]" />
                <span>Our Portfolio</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1666BA] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D7AD8]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#F5A623]" />
                <span className="leading-tight">
                  Trusted by
                  <br />
                  <strong className="font-medium text-slate-200">
                    Global Clients
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Headphones className="h-5 w-5 shrink-0 text-[#F5A623]" />
                <span className="leading-tight">
                  24/7 Dedicated
                  <br />
                  <strong className="font-medium text-slate-200">
                    Tech Support
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <BarChart2 className="h-5 w-5 shrink-0 text-[#F5A623]" />
                <span className="leading-tight">
                  High Performance
                  <br />
                  <strong className="font-medium text-slate-200">
                    Solutions
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        <Link
          to="/services"
          aria-label="Explore Digital Bhera Services"
          className="group absolute bottom-0 right-0 z-20 hidden items-end justify-end sm:flex"
        >
          <div className="relative flex h-[112px] w-[250px] items-end justify-end rounded-tl-[135px] bg-gradient-to-tr from-[#0B5DB7] to-[#1D7AD8] pb-4 pr-7 text-right shadow-2xl transition-all duration-300 group-hover:from-[#126DD1] group-hover:to-[#298BF0]">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-white/80" />
              <div className="text-left text-xs font-semibold leading-snug text-white">
                <span className="block text-blue-100">Your Growth</span>
                <span className="block font-bold">Our Technology</span>
              </div>
              <ArrowRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </Link>
      </section>

      {/* ================= SECTION 2: ABOUT US ================= */}
      <section className="section-pad bg-white">
        <div
          ref={aboutReveal.ref}
          className={`site-container reveal-block ${
            aboutReveal.isVisible ? "is-visible" : ""
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                <span className="h-0.5 w-7 bg-royal" />
                ABOUT US
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-navy-deep sm:text-4xl">
                Best Software &amp; Web Development{" "}
                <span className="text-royal">Company in Bhera</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Founded in Bhera, Sargodha and trusted by clients across Pakistan,
                the UAE, UK, USA, and Europe, Digital Bhera transforms ambitious
                ideas into reliable, revenue-generating software products.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Our multidisciplinary team unites UI/UX designers, full-stack web
                and mobile developers, SEO strategists, and AI/ML engineers under
                one roof—so your digital product launches fast, scales smoothly,
                and stays supported long after day one.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {COMPANY.aboutHighlights.map((item) => {
                  const Icon = ICON_MAP[item.icon] || Shield;
                  return (
                    <div
                      key={item.title}
                      className="group flex items-center gap-4 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#091836] text-[#3B82F6] shadow-md transition-colors duration-300 group-hover:bg-royal group-hover:text-white">
                        <Icon className="h-6 w-6 stroke-[2.2]" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-heading text-[15px] font-bold leading-snug text-[#091836]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-slate-500">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-9">
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 rounded-full bg-navy-deep px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal"
                >
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md py-6">
                <div className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-7">
                    <CollageAvatar
                      member={TEAM_MEMBERS[0]}
                      className="aspect-[4/5] w-full rounded-3xl"
                    />
                  </div>
                  <div className="col-span-5 flex flex-col gap-4">
                    <CollageAvatar
                      member={TEAM_MEMBERS[1]}
                      className="aspect-square w-full rounded-full"
                    />
                    <CollageAvatar
                      member={TEAM_MEMBERS[2]}
                      className="aspect-square w-full rounded-3xl"
                    />
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-royal/15 bg-royal-soft/90 px-5 py-3 text-center shadow-soft">
                  <p className="font-script text-2xl font-bold text-navy-deep sm:text-3xl">
                    Empowering Your Digital Success
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: SERVICES GRID ================= */}
      <section className="section-pad bg-surface-light">
        <div
          ref={servicesReveal.ref}
          className={`site-container reveal-block ${
            servicesReveal.isVisible ? "is-visible" : ""
          }`}
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              WHAT WE BUILD
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy-deep sm:text-4xl">
              Our Website Design &amp;{" "}
              <span className="text-royal">Development Services</span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              End-to-end digital engineering tailored to accelerate your brand,
              streamline operations, and unlock measurable growth.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HOME_FEATURED_SERVICES.map((srv) => {
              const Icon = ICON_MAP[srv.icon] || Globe;
              return (
                <article
                  key={srv.slug}
                  className="group flex flex-col justify-between rounded-card border border-slate-200/70 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-elevated"
                >
                  <div>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal-soft text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-bold text-navy-deep">
                      {srv.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {srv.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={`/services/${srv.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-royal transition-all group-hover:gap-2.5"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}

            <div className="flex flex-col justify-between rounded-card bg-navy-gradient p-8 text-white shadow-elevated transition-all duration-300 hover:-translate-y-1">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amberBrand">
                  <Sparkles className="h-3.5 w-3.5" />
                  Start Today
                </span>
                <h3 className="mt-5 font-heading text-2xl font-extrabold leading-snug text-white">
                  Bring Your Online Vision To Life
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-100/85">
                  Need a custom website, high-converting store, mobile app, or
                  AI/ML platform? Get a tailored roadmap and transparent estimate
                  from our senior engineers.
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <button
                  type="button"
                  onClick={() => openQuote()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-amberBrand px-6 py-3.5 text-sm font-bold text-navy-deep shadow-md transition hover:bg-amberBrand-hover hover:text-white"
                >
                  Get a Free Quote Today!
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/services"
                  className="block text-center text-xs font-semibold text-blue-200 hover:text-white hover:underline"
                >
                  Explore All {cms.services.length} Services →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: WHY CHOOSE US ================= */}
      <section className="section-pad bg-white">
        <div
          ref={whyReveal.ref}
          className={`site-container reveal-block ${
            whyReveal.isVisible ? "is-visible" : ""
          }`}
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              WHY CHOOSE US
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy-deep sm:text-4xl">
              Why Digital Bhera is a Trusted{" "}
              <span className="text-royal">Web &amp; AI Development Company</span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="bg-white">
                {!workspaceErr ? (
                  <img
                    src="/images/sections/why-choose-digitalbhera.png"
                    alt="Digital Bhera — Build Better Websites, Digital Solutions for a Better Tomorrow"
                    loading="lazy"
                    decoding="async"
                    onError={() => setWorkspaceErr(true)}
                    className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-card border border-slate-200 bg-surface-light p-10 text-center text-navy-deep">
                    <Code2 className="h-12 w-12 text-royal" />
                    <p className="mt-4 font-heading text-2xl font-bold">
                      Digital Bhera Studio
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Save your image as public/images/sections/why-choose-digitalbhera.png
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-base leading-relaxed text-slate-600">
                Choosing a technology partner isn&apos;t just about writing lines
                of code—it&apos;s about partnering with engineers who understand
                conversion rates, search engine visibility, cloud reliability, and
                real business ROI. At Digital Bhera, every project begins with
                measurable commercial goals and a transparent sprint plan.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                From clean React, Next.js, Laravel, and Shopify builds to advanced
                LLM assistants, predictive analytics, and FinOps dashboards, we
                combine international engineering standards with responsive human
                communication so you never feel left in the dark.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {[
                  "Clean Source Code Ownership",
                  "Core Web Vitals Tuned",
                  "Transparent Milestone Billing",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full bg-royal-soft px-3.5 py-1.5 text-xs font-semibold text-royal"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <blockquote className="mt-12 rounded-2xl border-l-4 border-royal bg-royal-soft px-6 py-6 sm:px-8 sm:py-7">
            <p className="font-heading text-base font-semibold leading-relaxed text-navy-deep sm:text-lg">
              &ldquo;We don&apos;t disappear after hitting deploy. Whether we
              launch your first business website or architect a multi-cloud AI
              analytics engine, Digital Bhera stands beside your growth with
              proactive monitoring, fast iterations, and 24/7 engineering
              care.&rdquo;
            </p>
            <footer className="mt-2 text-xs font-bold uppercase tracking-wider text-royal">
              — Ali Haider Naqvi, Founder &amp; CEO at Digital Bhera
            </footer>
          </blockquote>
        </div>
      </section>

      {/* ================= SECTION 5: PORTFOLIO CAROUSEL (LIVE CMS SYNCED) ================= */}
      <section className="section-pad bg-navy-deep text-white">
        <div
          ref={portfolioReveal.ref}
          className={`site-container reveal-block ${
            portfolioReveal.isVisible ? "is-visible" : ""
          }`}
        >
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amberBrand">
                OUR FEATURED WORK
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-white sm:text-4xl">
                Our Website Development{" "}
                <span className="text-sky-400">Portfolio</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous portfolio project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-sky-400 hover:bg-royal"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next portfolio project"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition hover:border-sky-400 hover:bg-royal"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {featuredProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`Show slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === slideIdx
                    ? "w-8 bg-amberBrand"
                    : "w-2.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
            <p className="font-script text-3xl font-bold text-sky-300 sm:text-4xl">
              From ideas to digital impact
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/portfolio"
                className="text-sm font-semibold text-blue-200 transition hover:text-amberBrand"
              >
                View Full Portfolio →
              </Link>
              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center gap-2 rounded-full bg-royal-gradient px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: EXACT LET'S TALK / CONTACT US SECTION ================= */}
      <section className="relative overflow-hidden bg-[#08132B] py-20 text-white lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[520px] rounded-full opacity-65 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(29, 108, 255, 0.78) 0%, rgba(11, 42, 122, 0.35) 55%, transparent 75%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#155EEF]/80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 -top-12 h-44 w-44 rounded-full bg-white/[0.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 h-24 w-28 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.55) 1.2px, transparent 1.2px)",
            backgroundSize: "12px 12px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full border-[14px] border-amberBrand/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-14 h-48 w-48 rounded-full border-[16px] border-amberBrand/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 right-20 h-20 w-24 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.55) 1.2px, transparent 1.2px)",
            backgroundSize: "12px 12px",
          }}
        />

        <div className="site-container relative z-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-6 hidden text-left lg:block"
          >
            <p className="font-script text-[22px] font-bold leading-snug text-white/95">
              Let&apos;s Build
              <br />
              Your Next
              <br />
              Project
            </p>
            <svg width="78" height="34" viewBox="0 0 78 34" fill="none" className="mt-1">
              <path
                d="M2 6C24 2 48 1 68 2"
                stroke="#FBBF24"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M10 18C26 14 48 15 68 23M68 23L59 17M68 23L61 30"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-8 hidden text-left lg:block"
          >
            <p className="font-script text-[22px] font-bold leading-snug text-white/95">
              From
              <br />
              Ideas to
              <br />
              Impact
            </p>
            <svg width="76" height="34" viewBox="0 0 76 34" fill="none" className="mt-1">
              <path
                d="M4 6C24 2 46 1 66 2"
                stroke="#FBBF24"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M62 18C45 14 24 16 6 23M6 23L15 17M6 23L13 30"
                stroke="rgba(255,255,255,0.75)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-3.5">
              <span className="h-[2px] w-10 bg-amberBrand" />
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                LET&apos;S TALK
              </span>
              <span className="h-[2px] w-10 bg-amberBrand" />
            </div>

            <h2 className="mt-5 font-heading text-3xl font-extrabold leading-tight text-white sm:text-5xl">
              Contact us today with any
              <span className="mt-1 block text-[#FBBF24]">questions!</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
              Digital Bhera is a well-established web, software &amp; AI
              development company that creates innovative and bespoke solutions
              to help your brand grow, scale, and stay ahead in the market.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openAppointment()}
                className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-navy-deep shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <Calendar className="h-4 w-4 text-royal" />
                <span>Schedule Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                className="inline-flex items-center gap-3 rounded-xl bg-[#FBBF24] px-7 py-4 text-sm font-bold text-[#08132B] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-amberBrand"
              >
                <Phone className="h-4 w-4 text-rose-600" />
                <span>Call: {COMPANY.contact.primaryPhone}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              {
                line1: "Free",
                line2: "Consultation",
                Icon: Headphones,
                iconColor: "text-slate-200",
              },
              {
                line1: "Tailored",
                line2: "Solutions",
                Icon: Rocket,
                iconColor: "text-rose-400",
              },
              {
                line1: "Experienced",
                line2: "Team",
                Icon: Users,
                iconColor: "text-indigo-400",
              },
              {
                line1: "Long-Term",
                line2: "Support",
                Icon: Shield,
                iconColor: "text-sky-400",
              },
            ].map(({ line1, line2, Icon, iconColor }) => (
              <div
                key={line1}
                className="flex items-center justify-center gap-3.5 text-left"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md">
                  <Icon className={`h-5 w-5 ${iconColor}`} />
                </span>
                <span className="text-sm font-semibold leading-tight text-white">
                  {line1}
                  <br />
                  <span className="font-medium text-blue-100/90">{line2}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: FREQUENTLY ASKED QUESTIONS ================= */}
      <section className="section-pad bg-surface-light">
        <div
          ref={faqReveal.ref}
          className={`site-container reveal-block ${
            faqReveal.isVisible ? "is-visible" : ""
          }`}
        >
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              GOT QUESTIONS?
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy-deep sm:text-4xl">
              Frequently Asked <span className="text-royal">Questions</span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Clear answers about our development workflow, timelines, global
              collaboration, and post-launch support.
            </p>
          </div>

          <FaqAccordion items={COMPANY.homeFaqs} />
        </div>
      </section>
    </>
  );
}