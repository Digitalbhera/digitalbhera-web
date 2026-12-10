import React, { useEffect, useState } from "react";
import { Link, useOutletContext, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Eye,
  Globe,
  Home,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import FaqAccordion from "../components/FaqAccordion";
import ScrollAnimate from "../components/ScrollAnimate";
import ServiceInlineForm from "../components/ServiceInlineForm";
import { COMPANY } from "../data/company";
import { getEnrichedServiceContent } from "../data/serviceCopy";
import { useCms } from "../context/CmsContext";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { openQuote, openAppointment } = useOutletContext();
  const { cms } = useCms();

  const service = cms.services.find((s) => s.slug === slug) || null;
  const enriched = getEnrichedServiceContent(service);

  const [activeMarketingTab, setActiveMarketingTab] = useState("");
  const [heroImgErr, setHeroImgErr] = useState(false);

  useEffect(() => {
    setHeroImgErr(false);
    if (enriched?.catExtra?.interactiveTabs?.length) {
      setActiveMarketingTab(enriched.catExtra.interactiveTabs[0].id);
    } else {
      setActiveMarketingTab("");
    }
  }, [slug]);

  if (!service || !enriched) {
    return (
      <section className="section-pad bg-surface-light text-center">
        <div className="site-container max-w-xl">
          <h1 className="font-heading text-3xl font-extrabold text-navy-deep">
            Service Not Found
          </h1>
          <p className="mt-3 text-slate-600">
            The requested service page could not be found. Browse our full
            catalog of services instead.
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-deep px-6 py-3 text-sm font-semibold text-white hover:bg-royal"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </Link>
        </div>
      </section>
    );
  }

  const {
    templateType,
    heroEyebrow,
    heroHeadline,
    heroSub,
    storyHeading,
    storyParagraphs,
    checklist,
    paddedOfferings,
    catExtra,
  } = enriched;

  const relatedServices = cms.services
    .filter((s) => s.slug !== service.slug)
    .sort((a, b) =>
      a.categoryId === service.categoryId && b.categoryId !== service.categoryId
        ? -1
        : 1
    )
    .slice(0, 3);

  const serviceSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.categoryLabel,
      description: service.shortDesc,
      provider: {
        "@type": "Organization",
        name: COMPANY.name,
        url: COMPANY.domain,
      },
      areaServed: COMPANY.clientCountries,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (service.faqs || []).map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  const LightBreadcrumb = ({ centered = false }) => (
    <nav
      aria-label="Breadcrumb"
      className={`mb-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 ${
        centered ? "justify-center" : ""
      }`}
    >
      <Link
        to="/"
        className="inline-flex items-center gap-1 transition-colors hover:text-royal"
      >
        <Home className="h-3.5 w-3.5" />
        Home
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
      <Link to="/services" className="transition-colors hover:text-royal">
        Services
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
      <span className="text-royal">{service.title}</span>
    </nav>
  );

  // =========================================================================
  // TEMPLATE A: WEB DESIGN LAYOUT (Soft Editorial Hero + Mission/Goal/Target + 6-Card Grid)
  // =========================================================================
  const renderDesignLayout = () => (
    <>
      {/* 1. Soft Lavender & Sky Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F3E8FF]/70 via-white to-[#EFF6FF] py-16 text-center lg:py-22">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-purple-200/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-sky-200/45 blur-3xl"
        />

        <div className="site-container relative z-10 max-w-4xl">
          <ScrollAnimate variant="fly-up">
            <LightBreadcrumb centered />
            <span className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-white/90 px-4 py-1 text-xs font-bold uppercase tracking-wider text-royal shadow-sm">
              <Palette className="h-3.5 w-3.5" />
              {heroEyebrow}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#091836] sm:text-5xl">
              {heroHeadline}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {heroSub}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openQuote(service.title)}
                className="inline-flex items-center gap-2 rounded-full bg-royal-gradient px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Get a Free Design Quote
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => openAppointment(service.title)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-[#091836] transition hover:border-royal hover:text-royal"
              >
                <Calendar className="h-4 w-4 text-royal" />
                Book Design Call
              </button>
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* 2. Split Design Philosophy Story + Clean Visual */}
      <section className="section-pad bg-white">
        <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <ScrollAnimate variant="fly-left" className="space-y-4 lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              CRAFTED FOR CLARITY
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
              {storyHeading}
            </h2>
            {storyParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-slate-600 sm:text-base"
              >
                {para}
              </p>
            ))}
          </ScrollAnimate>

          <ScrollAnimate variant="fly-right" delay={120} className="lg:col-span-6">
            <div className="bg-white">
              {!heroImgErr ? (
                <img
                  src="/images/sections/why-choose-digitalbhera.png"
                  alt={`${service.title} studio showcase`}
                  loading="lazy"
                  decoding="async"
                  onError={() => setHeroImgErr(true)}
                  className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center rounded-3xl border border-slate-200 bg-surface-light p-8 text-center">
                  <p className="font-heading text-xl font-bold text-navy-deep">
                    {service.title}
                  </p>
                </div>
              )}
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* 3. What We Use + Mission / Goal / Target Strip */}
      <section className="bg-surface-light py-16">
        <div className="site-container">
          <ScrollAnimate variant="fly-up" className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              DESIGN &amp; FRONTEND STACK
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
              What We <span className="text-royal">Use</span>
            </h2>
          </ScrollAnimate>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {(service.technologies || []).map((tech, idx) => (
              <ScrollAnimate key={tech} variant="zoom-in" delay={idx * 45}>
                <span className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white px-5 py-3 text-sm font-bold text-[#091836] shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royal/40 hover:text-royal">
                  <Sparkles className="h-4 w-4 text-royal" />
                  {tech}
                </span>
              </ScrollAnimate>
            ))}
          </div>

          {/* Our Mission / Our Goal / Our Target 3-Column Strip */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Our Mission",
                text: catExtra.mission,
                Icon: Compass,
              },
              {
                title: "Our Goal",
                text: catExtra.goal,
                Icon: Target,
              },
              {
                title: "Our Target",
                text: catExtra.target,
                Icon: Eye,
              },
            ].map(({ title, text, Icon }, idx) => (
              <ScrollAnimate
                key={title}
                variant={idx === 0 ? "fly-left" : idx === 2 ? "fly-right" : "fly-up"}
                delay={idx * 80}
              >
                <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-royal-soft text-royal">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#091836]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {text}
                  </p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 6-Card Detailed Design Services Grid */}
      <section className="section-pad bg-white">
        <div className="site-container">
          <ScrollAnimate variant="fly-up" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              WHAT IS INCLUDED
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#091836]">
              Our <span className="text-royal">{service.title}</span> Scope
            </h2>
          </ScrollAnimate>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paddedOfferings.map((item, idx) => (
              <ScrollAnimate
                key={item.title}
                variant={idx % 2 === 0 ? "fly-left" : "fly-right"}
                delay={(idx % 3) * 80}
              >
                <div className="h-full rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/35 hover:bg-white hover:shadow-elevated">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy-deep font-heading text-xs font-bold text-amberBrand">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#091836]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Checklist + Inline Consultation Form */}
      <section className="section-pad bg-surface-light">
        <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <ScrollAnimate variant="fly-left" className="space-y-5 lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              WHY PARTNER WITH US
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
              Looking for a Reliable {service.title} Team?
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              We design every screen around your actual buyers—balancing clean
              modern aesthetics with fast load times and clear conversion paths.
            </p>
            <ul className="space-y-3 pt-1">
              {checklist.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </ScrollAnimate>

          <ScrollAnimate variant="fly-right" delay={100} className="lg:col-span-6">
            <ServiceInlineForm
              serviceTitle={service.title}
              heading={`Start Your ${service.title}`}
            />
          </ScrollAnimate>
        </div>
      </section>
    </>
  );

  // =========================================================================
  // TEMPLATE B: DIGITAL MARKETING & AI/ML LAYOUT (Metrics Hero + Tools Matrix + Interactive Tabs)
  // =========================================================================
  const renderMarketingLayout = () => {
    const tabs = catExtra.interactiveTabs || [];
    const currentTab =
      tabs.find((t) => t.id === activeMarketingTab) || tabs[0];

    return (
      <>
        {/* 1. Light Dashboard Hero with Floating Metric Cards */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0F9FF] py-16 lg:py-22">
          <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <ScrollAnimate variant="fly-left" className="lg:col-span-7">
              <LightBreadcrumb />
              <span className="inline-flex items-center gap-2 rounded-full bg-royal-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal">
                <TrendingUp className="h-3.5 w-3.5" />
                {heroEyebrow}
              </span>
              <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#091836] sm:text-5xl">
                {heroHeadline}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {heroSub}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => openQuote(service.title)}
                  className="inline-flex items-center gap-2 rounded-full bg-royal-gradient px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Get Free Growth Audit
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-[#091836] transition hover:border-royal hover:text-royal"
                >
                  <Phone className="h-4 w-4 text-royal" />
                  {COMPANY.contact.primaryPhone}
                </a>
              </div>
            </ScrollAnimate>

            {/* Right Floating Performance Cards */}
            <ScrollAnimate variant="fly-right" delay={120} className="lg:col-span-5">
              <div className="relative rounded-3xl border border-blue-100 bg-white p-6 shadow-elevated">
                <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="font-heading text-sm font-bold text-[#091836]">
                    {service.title} Impact
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    Tracked Live
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:grid-cols-1">
                  {(catExtra.floatingMetrics || []).map((m, idx) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between rounded-2xl border border-slate-100 bg-[#F8FAFC] px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:bg-white hover:shadow-soft"
                      style={{ transitionDelay: `${idx * 40}ms` }}
                    >
                      <div>
                        <p className="text-xs font-bold text-[#091836]">
                          {m.label}
                        </p>
                        <p className="text-[11px] text-slate-500">{m.sub}</p>
                      </div>
                      <span className="font-heading text-2xl font-extrabold text-royal">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimate>
          </div>
        </section>

        {/* 2. Split Story + Inline Consultation Form */}
        <section className="section-pad bg-white">
          <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollAnimate variant="fly-left" className="space-y-4 lg:col-span-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                PRACTICAL STRATEGY
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
                {storyHeading}
              </h2>
              {storyParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-600 sm:text-base"
                >
                  {para}
                </p>
              ))}
              <ul className="space-y-2.5 pt-2">
                {checklist.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </ScrollAnimate>

            <ScrollAnimate variant="fly-right" delay={120} className="lg:col-span-6">
              <ServiceInlineForm
                serviceTitle={service.title}
                heading="Request Your Free Strategy Plan"
              />
            </ScrollAnimate>
          </div>
        </section>

        {/* 3. Tools & Platforms Matrix Grid */}
        <section className="section-pad bg-surface-light">
          <div className="site-container">
            <ScrollAnimate variant="fly-up" className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                TECHNOLOGY &amp; ANALYTICS STACK
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#091836]">
                {service.categoryLabel}{" "}
                <span className="text-royal">Tools We Master</span>
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Proven industry platforms configured cleanly for transparent
                attribution, speed, and automation.
              </p>
            </ScrollAnimate>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {(catExtra.toolsMatrix || []).map((tool, idx) => (
                <ScrollAnimate
                  key={tool.name}
                  variant="zoom-in"
                  delay={(idx % 6) * 45}
                >
                  <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/40 hover:shadow-elevated">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-soft text-royal">
                      <Wrench className="h-4 w-4" />
                    </span>
                    <p className="mt-3 font-heading text-xs font-bold text-[#091836]">
                      {tool.name}
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-medium text-slate-400">
                      {tool.tag}
                    </p>
                  </div>
                </ScrollAnimate>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive Clickable Growth Tabs */}
        {tabs.length > 0 && currentTab && (
          <section className="section-pad bg-white">
            <div className="site-container">
              <ScrollAnimate variant="fly-up" className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                  INTERACTIVE CAPABILITIES
                </p>
                <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#091836]">
                  Complete Solutions For Your{" "}
                  <span className="text-royal">Business Growth</span>
                </h2>
              </ScrollAnimate>

              <div className="mt-8 flex flex-wrap justify-center gap-2.5">
                {tabs.map((tab) => {
                  const active = tab.id === currentTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveMarketingTab(tab.id)}
                      className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all duration-200 sm:text-sm ${
                        active
                          ? "bg-royal text-white shadow-md"
                          : "border border-slate-200 bg-surface-light text-slate-700 hover:border-royal hover:text-royal"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-7 shadow-soft sm:p-10">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <span className="inline-block rounded-full bg-royal-soft px-3 py-1 text-xs font-bold uppercase text-royal">
                      {currentTab.label}
                    </span>
                    <h3 className="font-heading text-2xl font-extrabold text-[#091836]">
                      {currentTab.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      {currentTab.desc}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {currentTab.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm font-semibold text-[#091836]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-2xl bg-navy-gradient p-7 text-white shadow-elevated">
                      <p className="text-xs font-bold uppercase tracking-wider text-amberBrand">
                        WHAT WE DELIVER
                      </p>
                      <h4 className="mt-2 font-heading text-xl font-bold">
                        {service.title} Deliverables
                      </h4>
                      <ul className="mt-4 space-y-2.5 text-xs text-blue-100 sm:text-sm">
                        {paddedOfferings.slice(0, 4).map((off) => (
                          <li key={off.title} className="flex items-center gap-2">
                            <Sparkles className="h-3.5 w-3.5 shrink-0 text-amberBrand" />
                            <span>{off.title}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => openQuote(service.title)}
                        className="mt-6 w-full rounded-full bg-amberBrand px-5 py-3 text-xs font-extrabold text-[#091836] transition hover:bg-amberBrand-hover hover:text-white"
                      >
                        Start {currentTab.label} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 5. Global Reach Strip */}
        <section className="border-y border-slate-100 bg-surface-light py-12">
          <div className="site-container text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal">
              GLOBAL REACH
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#091836]">
              We Serve Clients{" "}
              <span className="text-royal">Across The Globe</span>
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              {COMPANY.clientCountries.map((country) => (
                <span
                  key={country}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
                >
                  <Globe className="h-3.5 w-3.5 text-royal" />
                  {country}
                </span>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  };

  // =========================================================================
  // TEMPLATE C: WEB DEVELOPMENT & MOBILE APPS LAYOUT
  // =========================================================================
  const renderDevelopmentLayout = () => (
    <>
      {/* 1. Bright Soft-Blue Hero + 4-Metric Ribbon */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFF] to-white pb-16 pt-14 lg:pb-20 lg:pt-18">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <ScrollAnimate variant="fly-left" className="lg:col-span-7">
              <LightBreadcrumb />
              <span className="inline-flex items-center gap-2 rounded-full bg-royal-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal">
                <Code2 className="h-3.5 w-3.5" />
                {heroEyebrow}
              </span>
              <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-[#091836] sm:text-5xl">
                {heroHeadline}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {heroSub}
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => openQuote(service.title)}
                  className="inline-flex items-center gap-2 rounded-full bg-royal-gradient px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openAppointment(service.title)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-[#091836] transition hover:border-royal hover:text-royal"
                >
                  <Calendar className="h-4 w-4 text-royal" />
                  Schedule Free Call
                </button>
              </div>
            </ScrollAnimate>

            <ScrollAnimate variant="fly-right" delay={120} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-blue-100 bg-white p-3 shadow-elevated transition-transform duration-500 hover:-translate-y-1">
                {!heroImgErr ? (
                  <img
                    src="/images/sections/why-choose-digitalbhera.png"
                    alt={`${service.title} engineering showcase`}
                    loading="eager"
                    onError={() => setHeroImgErr(true)}
                    className="h-auto w-full rounded-2xl object-contain"
                  />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center rounded-2xl bg-navy-gradient p-8 text-center text-white">
                    <p className="font-heading text-xl font-bold">
                      {service.title}
                    </p>
                  </div>
                )}
              </div>
            </ScrollAnimate>
          </div>

          <ScrollAnimate variant="fly-up" delay={180}>
            <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft sm:grid-cols-4 sm:p-6">
              {(catExtra.heroStats || []).map((st) => (
                <div key={st.label} className="text-center">
                  <p className="font-heading text-2xl font-extrabold text-royal sm:text-3xl">
                    {st.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-600">
                    {st.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* 2. Split Service Story + Inline Consultation Form */}
      <section className="section-pad bg-white">
        <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <ScrollAnimate variant="fly-left" className="space-y-4 lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              {service.categoryName}
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
              {storyHeading}
            </h2>
            {storyParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-slate-600 sm:text-base"
              >
                {para}
              </p>
            ))}

            <ul className="space-y-2.5 pt-2">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollAnimate>

          <ScrollAnimate variant="fly-right" delay={120} className="lg:col-span-6">
            <ServiceInlineForm
              serviceTitle={service.title}
              heading={`Get a ${service.title} Quote`}
            />
          </ScrollAnimate>
        </div>
      </section>

      {/* 3. What We Use — Tech Stack Grid */}
      <section className="bg-surface-light py-16">
        <div className="site-container">
          <ScrollAnimate variant="fly-up" className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              MODERN STACK
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
              What We <span className="text-royal">Use</span>
            </h2>
          </ScrollAnimate>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {(service.technologies || []).map((tech, idx) => (
              <ScrollAnimate key={tech} variant="zoom-in" delay={(idx % 4) * 55}>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royal/40 hover:shadow-elevated">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-soft text-royal">
                    <Zap className="h-4 w-4" />
                  </span>
                  <span className="font-heading text-sm font-bold text-[#091836]">
                    {tech}
                  </span>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 3 Vibrant Pastel Growth Cards */}
      <section className="section-pad bg-white">
        <div className="site-container">
          <ScrollAnimate variant="fly-up" className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              ENGINEERED FOR REAL RESULTS
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold uppercase tracking-tight text-[#091836] sm:text-4xl">
              Transforming Your Business For{" "}
              <span className="text-royal">Sustainable Growth</span>
            </h2>
          </ScrollAnimate>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {(catExtra.growthCards || []).map((card, idx) => (
              <ScrollAnimate
                key={card.title}
                variant={idx === 0 ? "fly-left" : idx === 2 ? "fly-right" : "fly-up"}
                delay={idx * 90}
              >
                <div
                  className={`flex h-full flex-col justify-between rounded-3xl border ${card.border} ${card.bg} p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-full bg-white/80 px-3 py-1 text-[11px] font-extrabold tracking-wider ${card.accent}`}
                    >
                      {card.badge}
                    </span>
                    <h3 className="mt-4 font-heading text-xl font-extrabold text-[#091836]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {card.desc}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-black/10 pt-4">
                    {card.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-xs font-bold text-[#091836]"
                      >
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${card.accent}`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 6-Card "Built For Success" Grid */}
      <section className="section-pad bg-surface-light">
        <div className="site-container">
          <ScrollAnimate variant="fly-up" className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              WHAT WE BUILD
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#091836]">
              Our {service.title}{" "}
              <span className="text-royal">Built For Success</span>
            </h2>
          </ScrollAnimate>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paddedOfferings.map((off, idx) => (
              <ScrollAnimate key={off.title} variant="fly-up" delay={(idx % 3) * 80}>
                <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/40 hover:shadow-elevated">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-royal-soft font-heading text-xs font-extrabold text-royal">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#091836]">
                    {off.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {off.desc}
                  </p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dark Navy Agency Showcase Strip */}
      <section className="section-pad bg-[#061326] text-white">
        <div className="site-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <ScrollAnimate variant="fly-left" className="lg:col-span-5">
            <span className="inline-block rounded-full bg-amberBrand/20 px-3.5 py-1 text-xs font-bold text-amberBrand">
              DIGITAL BHERA ENGINEERING
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight">
              Trusted {service.title}{" "}
              <span className="text-sky-400">Partner in Pakistan</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/85">
              We pair clean architectural foundations with responsive human
              communication—delivering software that stays fast and easy to
              maintain years after launch.
            </p>
            <button
              type="button"
              onClick={() => openQuote(service.title)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-amberBrand px-6 py-3 text-sm font-bold text-[#091836] transition hover:bg-amberBrand-hover hover:text-white"
            >
              Discuss Your Roadmap
              <ArrowRight className="h-4 w-4" />
            </button>
          </ScrollAnimate>

          <ScrollAnimate variant="fly-right" delay={120} className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {(catExtra.darkBannerFeatures || []).map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur-sm transition hover:border-sky-400/40 hover:bg-white/10"
                >
                  <ShieldCheck className="h-5 w-5 shrink-0 text-amberBrand" />
                  <span className="text-sm font-semibold text-white">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* 7. Hire Dedicated Developers Banner + Testimonials */}
      <section className="section-pad bg-white">
        <div className="site-container">
          <ScrollAnimate variant="zoom-in">
            <div className="rounded-3xl border border-blue-100 bg-gradient-to-r from-[#EFF6FF] via-white to-[#EEF4FF] p-8 shadow-soft sm:p-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-royal">
                    <Users className="h-4 w-4" />
                    FLEXIBLE HIRING
                  </span>
                  <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
                    Hire Dedicated{" "}
                    <span className="text-royal">{service.title}</span>{" "}
                    Developers
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Need full-time monthly engineers or a fixed-milestone pod?
                    Scale your engineering speed immediately without long
                    recruitment cycles.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openQuote(`Hire Dedicated ${service.title} Developer`)
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-royal-gradient px-6 py-3.5 text-sm font-bold text-white shadow-md hover:-translate-y-0.5"
                  >
                    Hire Developers Now
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-[#091836] hover:border-royal hover:text-royal"
                  >
                    <Phone className="h-4 w-4 text-royal" />
                    {COMPANY.contact.primaryPhone}
                  </a>
                </div>
              </div>
            </div>
          </ScrollAnimate>

          {catExtra.testimonials?.length > 0 && (
            <div className="mt-16">
              <ScrollAnimate variant="fly-up" className="text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                  CLIENT FEEDBACK
                </p>
                <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#091836]">
                  What Our Clients Say{" "}
                  <span className="text-royal">About Us</span>
                </h2>
              </ScrollAnimate>

              <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
                {catExtra.testimonials.map((t, idx) => (
                  <ScrollAnimate key={t.author} variant="fly-up" delay={idx * 90}>
                    <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-6 shadow-soft transition hover:-translate-y-1 hover:bg-white hover:shadow-elevated">
                      <div>
                        <div className="flex gap-1 text-amberBrand">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star key={n} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-slate-600">
                          &ldquo;{t.quote}&rdquo;
                        </p>
                      </div>
                      <div className="mt-5 border-t border-slate-200/70 pt-4">
                        <p className="font-heading text-sm font-bold text-[#091836]">
                          {t.author}
                        </p>
                        <p className="text-xs text-slate-500">{t.role}</p>
                      </div>
                    </div>
                  </ScrollAnimate>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );

  return (
    <>
      <SeoHead
        title={`${service.title} — ${service.categoryLabel}`}
        description={service.shortDesc}
        path={`/services/${service.slug}`}
        schema={serviceSchema}
      />

      {templateType === "design" && renderDesignLayout()}
      {templateType === "marketing" && renderMarketingLayout()}
      {templateType === "development" && renderDevelopmentLayout()}

      {/* ================= SHARED INDUSTRIES, FAQS & RELATED SERVICES ================= */}
      <section className="border-t border-slate-100 bg-white py-14">
        <div className="site-container">
          <ScrollAnimate variant="fly-up" className="text-center">
            <h2 className="font-heading text-2xl font-extrabold text-[#091836]">
              Industries We Serve With{" "}
              <span className="text-royal">{service.title}</span>
            </h2>
          </ScrollAnimate>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {(service.industries || []).map((ind, idx) => (
              <ScrollAnimate key={ind} variant="zoom-in" delay={(idx % 4) * 45}>
                <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/70 bg-[#F8FAFC] px-4 py-3 text-xs font-bold text-[#091836] transition hover:-translate-y-0.5 hover:border-royal/30 hover:bg-white sm:text-sm">
                  <Building2 className="h-4 w-4 shrink-0 text-royal" />
                  <span>{ind}</span>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {service.faqs?.length > 0 && (
        <section className="section-pad bg-surface-light">
          <div className="site-container">
            <ScrollAnimate
              variant="fly-up"
              className="mx-auto mb-10 max-w-2xl text-center"
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
                HELPFUL ANSWERS
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#091836]">
                {service.title} <span className="text-royal">FAQs</span>
              </h2>
            </ScrollAnimate>
            <FaqAccordion items={service.faqs} />
          </div>
        </section>
      )}

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-2xl font-extrabold text-[#091836] sm:text-3xl">
              Related <span className="text-royal">Services</span>
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-1 text-sm font-bold text-royal hover:underline"
            >
              All {cms.services.length} Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel, idx) => (
              <ScrollAnimate key={rel.slug} variant="fly-up" delay={idx * 80}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-royal/35 hover:bg-white hover:shadow-elevated">
                  <div>
                    <span className="rounded-full bg-royal-soft px-3 py-1 text-[11px] font-bold text-royal">
                      {rel.categoryLabel}
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#091836]">
                      {rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {rel.shortDesc}
                    </p>
                  </div>
                  <Link
                    to={`/services/${rel.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline"
                  >
                    Explore Service
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              </ScrollAnimate>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 items-center gap-8 rounded-3xl bg-navy-gradient p-7 text-white shadow-elevated sm:p-10 lg:grid-cols-12">
            <ScrollAnimate variant="fly-left" className="space-y-4 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amberBrand">
                <Clock className="h-3.5 w-3.5" />
                Fast 24-Hour Response
              </span>
              <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
                Let&apos;s Build Something Great{" "}
                <span className="text-amberBrand">Together</span>
              </h2>
              <p className="text-sm leading-relaxed text-blue-100/85">
                Share your goals for {service.title} and receive an honest scope
                outline, realistic timeline, and fixed-milestone estimate—with
                zero obligation.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full bg-amberBrand px-6 py-3 text-xs font-extrabold text-[#091836] hover:bg-amberBrand-hover hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  Call {COMPANY.contact.primaryPhone}
                </a>
                <button
                  type="button"
                  onClick={() => openAppointment(service.title)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white hover:text-[#091836]"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Call
                </button>
              </div>
            </ScrollAnimate>

            <ScrollAnimate variant="fly-right" delay={100} className="lg:col-span-6">
              <ServiceInlineForm
                serviceTitle={service.title}
                heading="Send Your Project Brief"
                compact
              />
            </ScrollAnimate>
          </div>
        </div>
      </section>
    </>
  );
}