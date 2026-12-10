import React, { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import {
  Headphones,
  Code2,
  Shield,
  GitBranch,
  Cloud,
  Award,
  ArrowRight,
  ChevronRight,
  Home,
  Linkedin,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import TechMotionBackground from "../components/TechMotionBackground";
import { COMPANY } from "../data/company";
import { TEAM_DEPARTMENTS, TEAM_MEMBERS } from "../data/team";

const WELCOME_FEATURES = [
  {
    title: "24/7 Technical Support",
    subtitle: "Always ready to assist",
    Icon: Headphones,
  },
  {
    title: "Agile Delivery Method",
    subtitle: "Transparent sprint cycles",
    Icon: GitBranch,
  },
  {
    title: "Custom Web Development",
    subtitle: "Scalable & bespoke builds",
    Icon: Code2,
  },
  {
    title: "Cloud & DevOps Support",
    subtitle: "Fast & secure hosting",
    Icon: Cloud,
  },
  {
    title: "Fast & Secure Solutions",
    subtitle: "Performance guaranteed",
    Icon: Shield,
  },
  {
    title: "100% Client Satisfaction",
    subtitle: "4.9/5 rated worldwide",
    Icon: Award,
  },
];

const GROWTH_PILLARS = [
  {
    num: "1.",
    title: "Custom Web & Enterprise Application Development",
    desc: "Every business has distinct operational workflows. We engineer tailored web platforms utilizing cutting-edge technologies including React, Next.js, Laravel, Node.js, and PHP 8+. Whether you need a corporate website, a multi-tenant SaaS portal, or an internal enterprise ERP, our solutions are built for speed, security, and effortless scalability.",
  },
  {
    num: "2.",
    title: "High-Converting E-Commerce Solutions",
    desc: "We build modern online storefronts on Shopify, WooCommerce, Magento, and custom headless stacks. From intuitive product filtering and integrated payment gateways (Stripe, PayFast, JazzCash, COD) to automated courier APIs, our e-commerce builds are designed to reduce checkout friction and boost revenue.",
  },
  {
    num: "3.",
    title: "Mobile Application Development (iOS & Android)",
    desc: "Reach your customers wherever they are with fluid, reliable mobile apps. Our mobile engineers deliver cross-platform React Native and Flutter applications as well as native Android (Kotlin) and iOS (Swift) builds—complete with offline sync, push notifications, and seamless store publishing.",
  },
  {
    num: "4.",
    title: "AI/ML, Data Science & Intelligent Automation",
    desc: "Turn operational data into a measurable competitive advantage. Led by our AI Research and Data Science team, we deploy private RAG & LLM knowledge assistants, predictive machine learning models, FinOps cloud anomaly engines, Power BI/Qlik dashboards, and automated CRM/WhatsApp workflows.",
  },
  {
    num: "5.",
    title: "SEO, Digital Growth & 24/7 Cloud Support",
    desc: "Our partnership does not end at deployment. Alongside white-hat technical SEO, conversion copywriting, and Meta/Google Ads management, we provide proactive 24/7 monitoring, automated off-site backups, SSL hardening, and ongoing performance optimization so your business runs without interruption.",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    num: "1.",
    title: "6+ Years of Industry Leadership",
    desc: "With over six years of hands-on software engineering and 180+ delivered projects across 12+ countries, our team brings proven technical judgment and reliability to startups, agencies, and enterprises alike.",
  },
  {
    num: "2.",
    title: "Agile & Transparent Workflow",
    desc: "We keep you in complete control from discovery to launch. Weekly staging builds, clear sprint milestones, and direct Slack, Zoom, and WhatsApp communication mean zero surprises on scope or deadlines.",
  },
  {
    num: "3.",
    title: "Cutting-Edge Tech & AI Stack",
    desc: "We stay ahead of modern engineering standards—combining React, Next.js, Tailwind CSS, Laravel, Node.js, Flutter, Python, PyTorch, and enterprise LLM frameworks to build future-proof software.",
  },
  {
    num: "4.",
    title: "User-Centric UI/UX Design",
    desc: "We design interfaces that earn trust in seconds. Clean visual hierarchy, crisp typography, mobile-first responsiveness, and WCAG-conscious contrast ensure visitors convert effortlessly on every device.",
  },
  {
    num: "5.",
    title: "24/7 Proactive Technical Support",
    desc: "Whether you need a rapid feature iteration, speed tuning, or urgent server assistance, our dedicated support engineers remain accessible around the clock to keep your digital products online.",
  },
  {
    num: "6.",
    title: "Cost-Effective, High-ROI Packages",
    desc: "Our flexible fixed-milestone, dedicated monthly developer, and hourly engagement models deliver international agency engineering quality at transparent, ROI-focused pricing.",
  },
];

function CirclePhoto({ member, className = "" }) {
  const [err, setErr] = useState(false);
  return (
    <div
      className={`overflow-hidden border-4 border-white bg-navy-gradient shadow-elevated ${className}`}
    >
      {!err && member?.image ? (
        <img
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          loading="lazy"
          onError={() => setErr(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-heading text-xl font-extrabold text-amberBrand">
          {member?.initials || "DB"}
        </div>
      )}
    </div>
  );
}

function TeamCard({ member }) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-elevated">
      <div className="relative aspect-[4/4] w-full overflow-hidden bg-navy-gradient">
        {!imgErr && member.image ? (
          <img
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            loading="lazy"
            onError={() => setImgErr(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-amberBrand/60 bg-white/10 font-heading text-xl font-extrabold text-amberBrand">
              {member.initials}
            </div>
            <p className="mt-2 text-xs text-blue-200">{member.department}</p>
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-navy-deep/85 px-2.5 py-1 text-[10px] font-bold text-amberBrand backdrop-blur-sm">
          {member.department}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-base font-bold text-navy-deep">
              {member.name}
            </h3>
            <p className="text-xs font-semibold text-royal">{member.role}</p>
          </div>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-royal-soft text-royal transition hover:bg-royal hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>
        </div>
        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600">
          {member.bio}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-surface-light px-2 py-0.5 text-[10.5px] font-semibold text-slate-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function AboutPage() {
  const { openQuote } = useOutletContext();
  const [selectedDept, setSelectedDept] = useState("All");
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [craftImgErr, setCraftImgErr] = useState(false);

  const filteredTeam =
    selectedDept === "All"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter(
          (m) =>
            m.department === selectedDept ||
            (m.departments && m.departments.includes(selectedDept))
        );

  return (
    <>
      <SeoHead
        title="About Us — Trusted Software, Web & AI Development Company"
        description="Learn about Digital Bhera in Bhera, Sargodha, Pakistan. Discover our mission, 6+ years of software & AI engineering, core capabilities, and leadership team."
        path="/about-us"
      />

      {/* ================= 1. CENTERED DARK NAVY HERO BANNER ================= */}
      <section className="relative overflow-hidden bg-[#061326] py-16 text-center text-white sm:py-20">
        <TechMotionBackground variant="footer" />
        <div className="site-container relative z-10">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            About Us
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
            <span className="font-semibold text-amberBrand">About Us</span>
          </nav>
        </div>
      </section>

      {/* ================= 2. WELCOME TO DIGITAL BHERA SPLIT SECTION ================= */}
      <section className="bg-gradient-to-b from-white via-white to-[#FFFDF6] pb-20 pt-16 lg:pb-24 lg:pt-20">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy + 2x3 Circular Icon Grid + CTA & Caveat Script */}
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-navy-deep">
                <span className="h-[2px] w-7 bg-royal" />
                ABOUT US
              </p>

              <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-[#091836] sm:text-4xl">
                Welcome to{" "}
                <span className="text-[#1D7AD8]">Digital Bhera</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium italic text-slate-500 sm:text-base">
                Your Trusted Partner for Digital Excellence in Bhera &amp; Beyond
              </p>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                <strong className="font-bold text-[#091836]">
                  Digital Bhera
                </strong>{" "}
                is a forward-thinking software engineering, web development,
                digital marketing, and AI/ML solutions company headquartered in
                Bhera, Sargodha, Punjab. With{" "}
                <strong className="text-[#091836]">6+ years</strong> of
                excellence and{" "}
                <strong className="text-[#091836]">180+ delivered projects</strong>,
                we help ambitious businesses turn ideas into fast, reliable
                digital products.
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                At{" "}
                <strong className="font-bold text-[#091836]">
                  Digital Bhera
                </strong>
                , we combine clean engineering standards, modern UI/UX design,
                and applied data science so startups and enterprises across
                Pakistan, the UAE, UK, USA, and Europe scale with complete
                confidence.
              </p>

              {/* 2-Col x 3-Row Dark Navy Circular Icon Grid */}
              <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
                {WELCOME_FEATURES.map(({ title, subtitle, Icon }) => (
                  <div key={title} className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#091836] text-[#3B82F6] shadow-md">
                      <Icon className="h-5 w-5 stroke-[2.2]" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-sm font-bold leading-snug text-[#091836]">
                        {title}
                      </h3>
                      <p className="text-xs text-slate-500">{subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom CTA Pill + Handwritten Caveat Script Note */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#091836] px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="leading-none">
                  <p className="font-script text-2xl font-bold text-[#091836]">
                    Empowering Your Digital Vision
                  </p>
                  <svg
                    width="130"
                    height="10"
                    viewBox="0 0 130 10"
                    fill="none"
                    className="mt-0.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 7C38 2.5 88 2 128 5"
                      stroke="#1D7AD8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right: Overlapping Team Photo Collage + Floating Blue Pill Badge */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md pb-12">
                {/* Main Rounded Rectangular Image */}
                <div className="overflow-hidden rounded-3xl border-4 border-white bg-navy-gradient shadow-elevated">
                  {!heroImgErr ? (
                    <img
                      src="/images/sections/about-headquarters.webp"
                      alt="Digital Bhera engineering studio and leadership team"
                      onError={() => setHeroImgErr(true)}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <img
                      src={TEAM_MEMBERS[0]?.image}
                      alt={TEAM_MEMBERS[0]?.name}
                      className="aspect-[4/3] w-full object-cover object-top"
                    />
                  )}
                </div>

                {/* Floating Royal Blue Badge on Right Edge */}
                <div className="absolute -right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-[#1D7AD8] px-4 py-2 text-xs font-bold text-white shadow-lg sm:-right-4">
                  6+ Years • 180+ Projects
                </div>

                {/* Bottom-Left Overlapping Circular Portrait */}
                <CirclePhoto
                  member={TEAM_MEMBERS[0]}
                  className="absolute bottom-0 left-4 z-10 h-28 w-28 rounded-full sm:h-32 sm:w-32"
                />

                {/* Bottom-Right Overlapping Circular Portrait */}
                <CirclePhoto
                  member={TEAM_MEMBERS[2]}
                  className="absolute -bottom-2 right-6 z-10 h-24 w-24 rounded-full sm:h-28 sm:w-28"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. CENTRAL ELEVATED EDITORIAL CONTENT CARD ================= */}
      <section className="bg-[#F8FAFC] pb-20 pt-4">
        <div className="site-container max-w-5xl">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-elevated sm:p-10 lg:p-12">
            {/* Opening Paragraph */}
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
              Here at{" "}
              <span className="font-bold text-[#1D7AD8]">Digital Bhera</span>, we
              are dedicated to building scalable, high-impact digital solutions
              that drive real commercial growth. Operating from{" "}
              {COMPANY.address.full}, our specialists blend strategic software
              architecture, conversion-focused design, search optimization, and
              production AI/ML to help modern businesses outperform competitors
              online.
            </p>

            {/* Block A: Accelerating Business Growth (5 Numbered Items) */}
            <div className="mt-10">
              <h2 className="border-l-4 border-[#1D7AD8] pl-3.5 font-heading text-xl font-extrabold text-[#091836] sm:text-2xl">
                Accelerating Business Growth with{" "}
                <span className="text-[#1D7AD8]">Digital Bhera</span>
              </h2>

              <div className="mt-6 space-y-4">
                {GROWTH_PILLARS.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5 transition-colors hover:border-royal/25 sm:p-6"
                  >
                    <h3 className="font-heading text-base font-bold text-[#091836] sm:text-lg">
                      <span className="mr-1.5 text-[#1D7AD8]">{item.num}</span>
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Block B: Why Choose Digital Bhera (6 Numbered Items) */}
            <div className="mt-12">
              <h2 className="border-l-4 border-[#1D7AD8] pl-3.5 font-heading text-xl font-extrabold text-[#091836] sm:text-2xl">
                Why Choose{" "}
                <span className="text-[#1D7AD8]">Digital Bhera</span> For Your
                Digital Journey?
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                We combine international engineering rigor with responsive,
                human communication. Here is what sets Digital Bhera apart:
              </p>

              <div className="mt-6 space-y-4">
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:border-royal/30 hover:shadow-soft sm:p-6"
                  >
                    <h3 className="font-heading text-base font-bold text-[#091836] sm:text-lg">
                      <span className="mr-1.5 text-[#1D7AD8]">{item.num}</span>
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Pale-Yellow Highlighted Callout Box */}
            <div className="mt-10 rounded-2xl border-l-4 border-[#F5A623] bg-[#FEFCE8] px-6 py-5">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                With{" "}
                <strong className="font-bold text-[#1D7AD8]">
                  Digital Bhera
                </strong>
                , your digital product is in safe hands—backed by clean source
                code ownership, transparent milestones, and dedicated engineers
                committed to turning your vision into long-term market impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. YOUR VISION, OUR DIGITAL CRAFTSMANSHIP ================= */}
      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-slate-300" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
                WHO WE REALLY ARE
              </span>
              <span className="h-[1.5px] w-8 bg-slate-300" />
            </div>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-[#091836] sm:text-4xl">
              Your Vision, Our Digital Craftsmanship
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                At{" "}
                <strong className="font-bold text-[#091836]">
                  Digital Bhera
                </strong>
                , we believe that remarkable software comes from the
                intersection of engineering precision and practical business
                empathy. Our studio is a dedicated team of full-stack developers,
                UI/UX designers, mobile specialists, SEO strategists, and AI/ML
                researchers committed to shipping clean, fast, maintainable
                systems.
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Backed by 6+ years of hands-on delivery serving clients in
                Pakistan, UAE (Dubai), Saudi Arabia, UK, USA, Canada, and
                Australia, we craft every website, store, mobile app, and data
                pipeline to scale effortlessly as your business grows.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openQuote()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#091836] px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-royal"
                >
                  Start Your Project With Us
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean White / No-Background Laptop Artwork */}
            <div className="lg:col-span-6">
              <div className="bg-white">
                {!craftImgErr ? (
                  <img
                    src="/images/sections/why-choose-digitalbhera.png"
                    alt="Digital Bhera — Build Better Websites, Digital Solutions for a Better Tomorrow"
                    loading="lazy"
                    decoding="async"
                    onError={() => setCraftImgErr(true)}
                    className="h-auto w-full object-contain"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-slate-200 bg-surface-light p-8 text-center">
                    <p className="font-heading text-lg font-bold text-navy-deep">
                      Digital Bhera Studio
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5. LEADERSHIP & ENGINEERING TEAM DIRECTORY (#team) ================= */}
      <section className="section-pad border-t border-slate-100 bg-[#F8FAFC]" id="team">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-royal">
              OUR PEOPLE
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-[#091836] sm:text-4xl">
              Leadership &amp;{" "}
              <span className="text-[#1D7AD8]">Engineering Team</span>
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Meet the founders, AI researchers, full-stack architects, and
              operations leaders behind Digital Bhera.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {TEAM_DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-[#091836] text-white shadow-soft"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-royal hover:text-royal"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredTeam.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
