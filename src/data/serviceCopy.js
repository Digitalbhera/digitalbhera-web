// Determines which of the 3 visual layouts each service category uses:
// - "development": Bright light-blue hero, inline quote card, 3 pastel growth cards, dark showcase, hire developer strip
// - "design": Soft lavender/white editorial hero, split story, Mission/Goal/Target, 6-card detailed grid, checklist split
// - "marketing": Metric-pill dashboard hero, full tools matrix, interactive clickable growth tabs, blue FAQ spotlight
export function getServiceTemplateType(categoryId) {
  if (categoryId === "web-design") return "design";
  if (categoryId === "digital-marketing" || categoryId === "ai-ml-data") {
    return "marketing";
  }
  return "development";
}

// Curated human-written deep editorial profiles per service slug
const CUSTOM_EDITORIAL = {
  "website-development": {
    heroEyebrow: "Custom Website Engineering • Bhera & Global",
    heroHeadline: "We Build Fast Websites That Actually Bring You Customers",
    heroSub:
      "A company website should work like your most reliable sales representative—loading quickly on every phone, explaining your value clearly, and turning visitors into real phone calls and WhatsApp inquiries.",
    storyHeading: "Why Business Owners Switch to Custom-Engineered Websites",
    storyParagraphs: [
      "Most small and mid-sized businesses start out with a quick drag-and-drop template. Within a year, the cracks show: mobile pages take five seconds to open, plugins break after routine updates, and Google pushes the site onto page three behind faster competitors.",
      "At Digital Bhera, we write clean, lightweight code tailored to your exact service pages and customer journey. Because we strip away bloated scripts and design every section around readability and inquiry flow, your site stays fast on 4G mobile connections across Pakistan, the Gulf, Europe, and North America.",
    ],
    checklist: [
      "Clean, readable URLs and semantic HTML5 built for Google indexing",
      "Compressed WebP imagery and sub-2-second mobile load performance",
      "Direct WhatsApp, phone, and validated lead-form routing",
      "Full source code and domain ownership with zero lock-in",
      "SSL encryption, automated backups, and hands-on post-launch care",
    ],
  },
  "ecommerce-development": {
    heroEyebrow: "High-Converting Online Stores",
    heroHeadline: "Online Stores Built for Smooth Browsing and Faster Checkout",
    heroSub:
      "Every extra tap or slow product filter costs you paid ad budget. We build clean, trustworthy storefronts designed to move shoppers smoothly from product discovery to completed payment.",
    storyHeading: "Fixing the Real Leaks That Hurt Online Store Revenue",
    storyParagraphs: [
      "Driving traffic through Instagram, TikTok, or Google Shopping is only half the equation. If product photos lag, size selectors jump around on mobile, or shipping rules stay hidden until the final step, buyers close the tab immediately.",
      "Our engineers build Shopify, WooCommerce, Magento, and custom headless storefronts with clear product galleries, instant variant switching, Cash on Delivery verification alongside Stripe/card checkouts, and clean inventory sync.",
    ],
    checklist: [
      "Mobile-first product detail pages with sticky Add-to-Cart controls",
      "Local & international gateways (Stripe, PayPal, PayFast, JazzCash, COD)",
      "Automated courier and order status notifications via Email & WhatsApp",
      "Fast category filters, predictive search, and slide-out cart upsells",
      "Clean GA4, Meta Pixel, and server-side Conversions API tracking",
    ],
  },
  "website-design": {
    heroEyebrow: "Human-Centered UI/UX & Brand Design",
    heroHeadline: "Website Design That Earns Trust in the First Three Seconds",
    heroSub:
      "Visitors form an opinion about your company before they finish reading the first headline. We craft calm, intentional layouts in Figma that make your brand look established, clear, and easy to work with.",
    storyHeading: "Good Design Is About Clarity, Not Visual Noise",
    storyParagraphs: [
      "Many websites try so hard to look flashy that visitors cannot figure out what the company actually sells or how to contact them. Strong commercial web design removes friction: generous spacing, legible typography, honest photography, and obvious next steps.",
      "Our designers map out your user flows and wireframes before selecting colors or components. You see interactive desktop and mobile screens early in the process, request adjustments comfortably, and move into development with total confidence.",
    ],
    checklist: [
      "Bespoke Figma design systems—never recycled generic themes",
      "Balanced visual hierarchy with accessible text contrast (WCAG AA)",
      "Dedicated mobile, tablet, and desktop responsive breakpoints",
      "Clickable Figma prototypes you can test before coding starts",
      "Organized brand tokens, icons, and developer-ready handoff files",
    ],
  },
  "digital-marketing-services": {
    heroEyebrow: "Measurable Organic & Paid Growth",
    heroHeadline: "Smarter Marketing. Real Inquiries. Zero Guesswork.",
    heroSub:
      "Vanity likes do not pay salaries. We combine technical SEO, high-intent Google and Meta campaigns, and clear landing pages so you can see exactly which channel brings qualified buyers.",
    storyHeading: "Marketing Grounded in Real Numbers, Not Empty Reports",
    storyParagraphs: [
      "Business owners often come to us frustrated after spending months boosting social posts with almost nothing to show in their sales pipeline. Effective digital marketing connects search intent, ad creative, landing page messaging, and conversion tracking into one accountable loop.",
      "Our team audits your current funnel first, fixes broken pixel or analytics tracking, and launches disciplined weekly experiments across SEO, Facebook/Instagram Ads, and content so your cost per qualified lead steadily improves.",
    ],
    checklist: [
      "Transparent ad accounts—you always own your Google & Meta assets",
      "Full GA4, Tag Manager, and WhatsApp/form conversion event tracking",
      "Keyword-mapped SEO content that compounds organic traffic monthly",
      "Split-tested ad creatives and retargeting funnels to recover visitors",
      "Plain-English monthly reports tied to leads, calls, and revenue",
    ],
  },
  "seo-services": {
    heroEyebrow: "White-Hat Search Engine Optimization",
    heroHeadline: "Earn Steady Google Traffic Without Paying for Every Click",
    heroSub:
      "Paid ads stop the minute you pause your budget. Clean technical SEO, helpful human-written content, and strong local signals keep bringing high-intent customers month after month.",
    storyHeading: "How Sustainable SEO Works After Modern Google Updates",
    storyParagraphs: [
      "Keyword stuffing and cheap spam backlinks get websites penalized today. Search engines reward pages that load quickly, answer real buyer questions thoroughly, use structured schema markup, and demonstrate real local and topical credibility.",
      "We start with a technical crawl to repair broken links, slow pages, and indexing errors. From there, we optimize your core service pages, strengthen your Google Business Profile, and publish genuinely helpful articles that build lasting authority.",
    ],
    checklist: [
      "Complete technical SEO audit (Core Web Vitals, crawl health, sitemaps)",
      "Commercial keyword research mapped to dedicated service landing pages",
      "On-page titles, headings, internal links, and JSON-LD rich schema",
      "Local map pack and Google Business Profile authority optimization",
      "100% white-hat practices safe against core algorithm updates",
    ],
  },
  "ai-llm-application-development": {
    heroEyebrow: "Applied AI & Private RAG Engineering",
    heroHeadline: "Practical AI Assistants Grounded Strictly in Your Business Data",
    heroSub:
      "Move beyond hype and generic chat boxes. We engineer secure, citation-backed AI applications that answer customer questions, extract document data, and automate repetitive internal lookups accurately.",
    storyHeading: "Why Production Business AI Needs Guardrails and Engineering Discipline",
    storyParagraphs: [
      "A raw language model plugged into a website will happily invent prices or outdated company policies if left unchecked. Real business AI requires structured document retrieval (RAG), strict role permissions, source citations, and clean human handoffs when confidence is low.",
      "Led by our AI Research and Engineering team, Digital Bhera builds private knowledge assistants, WhatsApp support agents, and document OCR pipelines while keeping your proprietary files isolated and your monthly token spend predictable.",
    ],
    checklist: [
      "Hybrid vector + keyword retrieval so exact product codes and terms match",
      "Mandatory source citations and graceful human-agent fallback rules",
      "Zero-data-retention enterprise APIs or self-hosted open-weight models",
      "Automated accuracy evaluation suites before every production release",
      "Smart model routing and caching to cut monthly LLM API costs",
    ],
  },
  "android-app-development": {
    heroEyebrow: "Native Kotlin & Cross-Platform Mobile Engineering",
    heroHeadline: "Fast, Reliable Android Apps Built for Everyday Real-World Devices",
    heroSub:
      "Your customers do not all carry flagship phones on gigabit Wi-Fi. We build lightweight, battery-friendly Android applications that open fast, handle weak networks gracefully, and pass Google Play review cleanly.",
    storyHeading: "Engineering Android Apps People Actually Keep Installed",
    storyParagraphs: [
      "Heavy apps that drain battery, freeze on mid-range phones, or lose user input when a mobile signal drops get uninstalled within days. Good Android engineering respects device memory, compresses media intelligently, and caches essential screens offline.",
      "Whether you need a customer e-commerce app, a field-force logistics tracker, or a booking platform paired with a web admin panel, we handle Kotlin/Jetpack Compose UI, secure cloud APIs, push notifications, and full Play Console publishing.",
    ],
    checklist: [
      "Modern Kotlin & Jetpack Compose interfaces following Material 3",
      "Tested on entry-level, mid-range, and flagship Android handsets",
      "Offline caching, reliable background sync, and Firebase push alerts",
      "Seamless local & global payments, maps, camera, and QR integrations",
      "Complete Google Play Console policy compliance and AAB submission",
    ],
  },
};

// Category-level rich visual data for the 3 page layouts
const CATEGORY_EXTRAS = {
  "web-development": {
    heroTagline: "Software & Web Engineering",
    heroStats: [
      { value: "6+", label: "Years Building Web Systems" },
      { value: "180+", label: "Production Launches" },
      { value: "95+", label: "Avg. Speed Score" },
      { value: "24/7", label: "Post-Launch Care" },
    ],
    growthCards: [
      {
        badge: "PERFORMANCE",
        title: "Built for Speed & Search Visibility",
        desc: "Every template, query, and image asset is tuned so visitors on mobile networks experience instant page loads and Google crawls your content cleanly.",
        bg: "bg-[#E0F2FE]",
        border: "border-sky-200",
        accent: "text-[#0369A1]",
        points: ["Clean Core Web Vitals", "Semantic HTML5 & JSON-LD", "Edge CDN Caching"],
      },
      {
        badge: "RELIABILITY",
        title: "Maintainable, Ownership-First Code",
        desc: "No hidden lock-in or fragile plugin chains. You receive clean Git repositories, clear documentation, and modular components easy to extend later.",
        bg: "bg-[#ECFCCB]",
        border: "border-lime-300",
        accent: "text-[#3F6212]",
        points: ["100% Source Code Ownership", "Automated Backups & SSL", "Zero Bloated Scripts"],
      },
      {
        badge: "CONVERSION",
        title: "Structured Around Real Business Leads",
        desc: "We organize navigation, proof sections, and contact touchpoints around how real buyers evaluate vendors—turning traffic into booked calls.",
        bg: "bg-[#FCE7F3]",
        border: "border-pink-200",
        accent: "text-[#9D174D]",
        points: ["Clear Service Silos", "WhatsApp & Form Funnels", "GA4 Event Tracking"],
      },
    ],
    darkBannerFeatures: [
      "Dedicated Senior Full-Stack Engineers",
      "Weekly Staging Preview Links",
      "OWASP Security & Input Hardening",
      "Mobile-First Responsive Testing",
      "Zero-Downtime Cloud Deployment",
      "30-Day Complimentary Launch Warranty",
    ],
    testimonials: [
      {
        quote:
          "Digital Bhera rebuilt our slow store into a clean, fast platform. Mobile inquiries jumped within the first month, and their engineers explain everything in plain language.",
        author: "Tariq Mansoor",
        role: "Operations Director, Retail Brand (Dubai)",
      },
      {
        quote:
          "Every Friday we received a live staging link showing exact sprint progress. Zero excuses, clean code, and smooth launch onto our domain.",
        author: "Sarah Mitchell",
        role: "Founder, B2B Consulting Studio (UK)",
      },
      {
        quote:
          "Having one team handle our web architecture, SEO structure, and post-launch hosting saved us months of back-and-forth with freelancers.",
        author: "Kamran Siddiqui",
        role: "Managing Partner, Logistics Group (Lahore)",
      },
    ],
  },
  "mobile-apps": {
    heroTagline: "Mobile Product Engineering",
    heroStats: [
      { value: "60fps", label: "Smooth Native Rendering" },
      { value: "99.7%", label: "Crash-Free Sessions" },
      { value: "iOS +", label: "Android Ready" },
      { value: "24/7", label: "Maintenance SLA" },
    ],
    growthCards: [
      {
        badge: "USER EXPERIENCE",
        title: "Thumb-Friendly Flows People Enjoy",
        desc: "We prototype every screen, gesture, and onboarding step before engineering so users complete tasks in seconds without confusion.",
        bg: "bg-[#E0F2FE]",
        border: "border-sky-200",
        accent: "text-[#0369A1]",
        points: ["Clean Onboarding UX", "RTL & Multi-Language Ready", "Accessible Tap Targets"],
      },
      {
        badge: "ENGINEERING",
        title: "Offline Resilience & Real-Time Sync",
        desc: "Smart local caching, push notifications, and WebSocket feeds ensure your app remains useful even when mobile data fluctuates.",
        bg: "bg-[#ECFCCB]",
        border: "border-lime-300",
        accent: "text-[#3F6212]",
        points: ["Fast Cold Start", "Encrypted Token Auth", "Real-Time GPS & Chat"],
      },
      {
        badge: "LAUNCH",
        title: "End-to-End Store Publishing",
        desc: "From privacy disclosures and TestFlight betas to Play Console review checklists, we guide your app smoothly onto both stores.",
        bg: "bg-[#FCE7F3]",
        border: "border-pink-200",
        accent: "text-[#9D174D]",
        points: ["Play Store Compliance", "App Store HIG Polish", "OTA Hotfix Ready"],
      },
    ],
    darkBannerFeatures: [
      "Unified Mobile + Backend API Team",
      "Real-Device Android & iOS QA",
      "Biometric Login & Secure Storage",
      "Push Notifications & Deep Links",
      "Admin Web Panel Included on Request",
      "Store Submission & Crash Monitoring",
    ],
    testimonials: [
      {
        quote:
          "Our delivery app runs smoothly even on older Android phones used by our riders. Their team handled both the mobile app and the dispatch dashboard cleanly.",
        author: "Faisal Mehmood",
        role: "Co-Founder, Quick-Commerce Venture",
      },
      {
        quote:
          "Passing Apple App Store review used to stall our launches. Digital Bhera structured everything cleanly and got our first build approved quickly.",
        author: "Nadia Al-Harbi",
        role: "Product Lead, HealthTech Platform (Riyadh)",
      },
      {
        quote:
          "Clear weekly builds via TestFlight and Firebase meant our leadership team could test real features on their phones every single week.",
        author: "Imran Qureshi",
        role: "Director, Education Network (UK)",
      },
    ],
  },
  "web-design": {
    mission:
      "To craft clear, memorable digital interfaces that communicate your company's real credibility and remove every barrier between visitor curiosity and direct contact.",
    goal:
      "Every layout we design aims for two practical outcomes: effortless reading on any screen size and measurably higher quote, call, or checkout conversion.",
    target:
      "Startups, growing local businesses, e-commerce brands, and international agencies looking for thoughtful, human-crafted UI/UX without bloated templates.",
    extraDesignCards: [
      {
        title: "Wireframing & User Flows",
        desc: "Before picking colors or fonts, we sketch the exact structure of every page so headlines, proof blocks, and calls to action sit in natural reading order.",
      },
      {
        title: "Brand-Matched Visual Systems",
        desc: "Consistent spacing scales, clean typography pairings, custom iconography, and reusable button/card states that keep your entire website cohesive.",
      },
      {
        title: "Mobile & Tablet Ergonomics",
        desc: "Over two-thirds of visitors open sites on smartphones. We design thumb-friendly menus, scannable cards, and uncluttered mobile forms from day one.",
      },
      {
        title: "Conversion-Centered Sections",
        desc: "Strategic placement of case studies, service specifics, transparent FAQs, and low-friction inquiry options that help hesitant visitors take action.",
      },
      {
        title: "Interactive Figma Prototypes",
        desc: "Click through menus, dropdowns, and inner pages inside a live prototype link to give feedback naturally before engineering starts.",
      },
      {
        title: "Clean Developer Handoff",
        desc: "Organized layers, exported SVG/WebP assets, and exact Tailwind/CSS tokens—or direct front-end coding by our in-house React engineers.",
      },
    ],
  },
  "digital-marketing": {
    floatingMetrics: [
      { label: "Organic Clicks", value: "+148%", sub: "6-Month Avg." },
      { label: "Cost Per Lead", value: "-34%", sub: "After Funnel Tuning" },
      { label: "Tracking Accuracy", value: "100%", sub: "GA4 + CAPI" },
    ],
    toolsMatrix: [
      { name: "Google Analytics 4", tag: "Attribution" },
      { name: "Search Console", tag: "Indexing" },
      { name: "Google Ads", tag: "Search & PPC" },
      { name: "Meta Ads Manager", tag: "FB & IG" },
      { name: "Ahrefs", tag: "Backlinks" },
      { name: "SEMrush", tag: "Keyword Gaps" },
      { name: "Tag Manager", tag: "Event Pixels" },
      { name: "Looker Studio", tag: "Live Reports" },
      { name: "Screaming Frog", tag: "Site Audits" },
      { name: "Klaviyo", tag: "Email Flows" },
      { name: "WhatsApp API", tag: "Lead Desk" },
      { name: "Microsoft Clarity", tag: "Heatmaps" },
    ],
    interactiveTabs: [
      {
        id: "seo",
        label: "Technical & Local SEO",
        title: "Rank for Commercial Searches That Actually Convert",
        desc: "We repair crawl bottlenecks, structure dedicated service pages, optimize your Google Business Profile, and publish genuinely useful content so prospects find you organically.",
        bullets: [
          "Deep technical audit & Core Web Vitals cleanup",
          "Service-level keyword mapping without stuffing",
          "Structured JSON-LD schema & clean internal linking",
        ],
      },
      {
        id: "paid-ads",
        label: "Google & Meta Ads",
        title: "Disciplined Paid Campaigns Built Around Qualified Leads",
        desc: "Instead of wasting spend on broad boosted posts, we structure high-intent search ads, retargeting audiences, and direct WhatsApp/form funnels with clear CPA targets.",
        bullets: [
          "Server-side Meta CAPI & accurate conversion pixels",
          "Multiple ad creatives tested systematically each week",
          "Dedicated high-speed landing pages matched to ad copy",
        ],
      },
      {
        id: "content",
        label: "Human Copy & Social",
        title: "Clear Brand Storytelling Written for Real People",
        desc: "Readers spot generic filler immediately. Our writers and designers craft honest website pages, practical articles, and scroll-stopping visuals that build real trust.",
        bullets: [
          "Original, research-backed blogs safe for AdSense & Google",
          "Consistent visual carousels, reels, and LinkedIn authority posts",
          "Monthly editorial calendar approved by your team in advance",
        ],
      },
      {
        id: "analytics",
        label: "Conversion & BI Tracking",
        title: "Know Exactly Which Campaign Paid for Itself",
        desc: "Every call click, WhatsApp tap, quote form, and checkout event flows into one live Looker Studio dashboard so budget decisions stay grounded in real facts.",
        bullets: [
          "End-to-end UTM and lead source attribution",
          "Heatmap analysis to fix landing page drop-off points",
          "Plain-English monthly growth reviews with clear next actions",
        ],
      },
    ],
  },
  "ai-ml-data": {
    floatingMetrics: [
      { label: "Manual Ops Saved", value: "65%", sub: "Via Automation" },
      { label: "Cloud Waste Cut", value: "20–40%", sub: "FinOps Alerts" },
      { label: "Grounded Accuracy", value: "98%+", sub: "Cited RAG" },
    ],
    toolsMatrix: [
      { name: "Python & FastAPI", tag: "ML Backends" },
      { name: "PyTorch", tag: "Deep Learning" },
      { name: "Scikit-Learn", tag: "Predictive ML" },
      { name: "OpenAI / Gemini", tag: "LLM APIs" },
      { name: "LangGraph", tag: "AI Agents" },
      { name: "pgvector / Qdrant", tag: "Vector Search" },
      { name: "Power BI", tag: "Executive BI" },
      { name: "Qlik Sense", tag: "Data Models" },
      { name: "SQL & dbt", tag: "Warehousing" },
      { name: "MLflow", tag: "Model Tracking" },
      { name: "n8n Automation", tag: "Workflows" },
      { name: "Docker & AWS", tag: "MLOps Deploy" },
    ],
    interactiveTabs: [
      {
        id: "rag",
        label: "Private AI & RAG",
        title: "Ask Questions Across Your Private Documents Safely",
        desc: "Deploy internal knowledge assistants and customer support agents grounded strictly in your PDFs, manuals, and SQL records—complete with citations and access control.",
        bullets: [
          "Hybrid semantic + exact keyword retrieval",
          "Zero public training on your confidential company data",
          "Confidence thresholds with clean human support handoff",
        ],
      },
      {
        id: "ml",
        label: "Predictive Modeling",
        title: "Forecast Demand, Churn, and Operational Risk Early",
        desc: "Move past static spreadsheets with explainable machine learning models that flag inventory gaps, at-risk subscribers, and revenue trends before they hit your bottom line.",
        bullets: [
          "Feature engineering tailored to your historical records",
          "Explainable SHAP insights executives can actually audit",
          "Automated drift detection & scheduled retraining pipelines",
        ],
      },
      {
        id: "bi",
        label: "BI & FinOps Analytics",
        title: "One Live Source of Truth Across Finance & Cloud Spend",
        desc: "Unify ERP, CRM, payment gateway, and AWS/GCP billing exports into automated executive dashboards with real-time anomaly alerts.",
        bullets: [
          "Automated daily ETL eliminating manual Excel copy-paste",
          "Per-tenant cloud and AI token unit-economics tracking",
          "Instant Slack or email spike notifications",
        ],
      },
      {
        id: "automation",
        label: "Workflow Automation",
        title: "Connect Your Business Apps Without Per-Task SaaS Bloat",
        desc: "Automate lead qualification, invoice parsing, WhatsApp follow-ups, and scheduled reporting using resilient self-hosted n8n and Python pipelines.",
        bullets: [
          "Human-in-the-loop approvals for sensitive financial actions",
          "Built-in retry queues and failure alerts so zero data drops",
          "Full ownership inside your own cloud environment",
        ],
      },
    ],
  },
};

/**
 * Combines a service object from CmsContext/services.js with rich,
 * natural human-written editorial sections tailored specifically to that service.
 */
export function getEnrichedServiceContent(service) {
  if (!service) return null;

  const templateType = getServiceTemplateType(service.categoryId);
  const custom = CUSTOM_EDITORIAL[service.slug];
  const catExtra =
    CATEGORY_EXTRAS[service.categoryId] || CATEGORY_EXTRAS["web-development"];

  const lowerTitle = service.title.toLowerCase();

  const heroEyebrow =
    custom?.heroEyebrow ||
    `${service.categoryLabel} • Digital Bhera Studio`;
  const heroHeadline =
    custom?.heroHeadline ||
    `Practical ${service.title} Built for Long-Term Business Growth`;
  const heroSub =
    custom?.heroSub ||
    service.heroPitch ||
    service.shortDesc;

  const storyHeading =
    custom?.storyHeading ||
    `How Digital Bhera Approaches ${service.title} Differently`;

  const storyParagraphs = custom?.storyParagraphs || [
    service.intro ||
      `Choosing the right partner for ${lowerTitle} comes down to clear communication, clean technical decisions, and measurable results after launch. Too many projects get handed over half-finished without speed tuning, mobile testing, or a real maintenance plan.`,
    `At Digital Bhera, our specialists plan your ${lowerTitle} project around practical business outcomes first. We break work into visible milestones, share live preview builds every week, and keep your team informed in plain language—serving clients from Bhera and Sargodha to Dubai, Riyadh, London, and North America.`,
  ];

  const checklist = custom?.checklist || [
    `Tailored ${service.title} strategy aligned with your real customer journey`,
    "Clean, lightweight architecture tuned for fast mobile & desktop loading",
    "Transparent fixed-milestone or dedicated monthly engagement options",
    "Direct access to senior engineers via Slack, Zoom, Phone, and WhatsApp",
    "Post-launch testing, security hardening, and dependable ongoing care",
  ];

  // Ensure at least 6 rich capability cards for grids
  const baseOfferings = Array.isArray(service.offerings) ? service.offerings : [];
  const paddedOfferings =
    baseOfferings.length >= 6
      ? baseOfferings
      : [
          ...baseOfferings,
          {
            title: "Performance & Quality Assurance",
            desc: `Thorough cross-device testing, speed profiling, and security checks before your ${lowerTitle} deliverables go live.`,
          },
          {
            title: "Ongoing Care & Scaling Support",
            desc: "Post-launch monitoring, quick refinements, and technical guidance as your traffic, team, or feature roadmap grows.",
          },
        ].slice(0, 6);

  return {
    templateType,
    heroEyebrow,
    heroHeadline,
    heroSub,
    storyHeading,
    storyParagraphs,
    checklist,
    paddedOfferings,
    catExtra,
  };
}