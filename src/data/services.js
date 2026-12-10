export const SERVICE_CATEGORIES = [
  {
    id: "web-development",
    name: "WEB DEVELOPMENT",
    label: "Web Development",
    description:
      "Scalable websites, e-commerce platforms, custom PHP/Laravel portals, and high-speed Node.js & Next.js web applications.",
    accent: "text-royal",
  },
  {
    id: "digital-marketing",
    name: "DIGITAL MARKETING",
    label: "Digital Marketing",
    description:
      "Data-backed SEO, paid social campaigns, conversion copywriting, and full-funnel growth strategies that generate qualified leads.",
    accent: "text-amberBrand-hover",
  },
  {
    id: "web-design",
    name: "WEB DESIGN",
    label: "Web Design",
    description:
      "Conversion-focused UI/UX design, responsive storefronts, complete website redesigns, and bespoke landing pages.",
    accent: "text-sky-600",
  },
  {
    id: "mobile-apps",
    name: "MOBILE APPS",
    label: "Mobile Apps",
    description:
      "Cross-platform React Native & Flutter apps, native Android/iOS builds, and engaging mobile games engineered for retention.",
    accent: "text-indigo-600",
  },
  {
    id: "ai-ml-data",
    name: "AI/ML & DATA ANALYSIS",
    label: "AI/ML & Data Analysis",
    description:
      "Production LLM & RAG assistants, predictive ML models, executive BI dashboards, FinOps anomaly engines, and workflow automation.",
    accent: "text-emerald-600",
  },
];

export const COMMON_WORKFLOW = [
  {
    step: "01",
    title: "Discovery & Technical Audit",
    desc: "We map your business goals, user personas, competitors, and architecture requirements into a clear scope and milestone roadmap.",
  },
  {
    step: "02",
    title: "UI/UX & Architecture Blueprint",
    desc: "Interactive Figma wireframes, database schemas, and API contracts are finalized for your sign-off before engineering begins.",
  },
  {
    step: "03",
    title: "Agile Sprint Engineering",
    desc: "Clean, modular code is built in transparent 1-to-2 week sprints with live staging links so you track real progress continuously.",
  },
  {
    step: "04",
    title: "QA, Security & Speed Tuning",
    desc: "Rigorous cross-device QA, automated testing, OWASP security hardening, and Core Web Vitals optimization ensure zero launch surprises.",
  },
  {
    step: "05",
    title: "Deployment & 24/7 Care",
    desc: "Zero-downtime production launch, analytics verification, team training, and proactive post-launch monitoring and updates.",
  },
];

export const ENGAGEMENT_MODELS = [
  {
    title: "Fixed-Scope Milestone Delivery",
    badge: "Most Popular",
    desc: "Ideal for defined websites, redesigns, and MVPs with locked deliverables, transparent fixed pricing, and clear milestone sign-offs.",
    perks: [
      "Guaranteed timeline & fixed budget",
      "Weekly staging preview builds",
      "30-day complimentary post-launch support",
    ],
  },
  {
    title: "Dedicated Monthly Engineers",
    badge: "Best for Scaling",
    desc: "Embed full-stack, mobile, or AI/ML engineers directly into your team with daily standups, full IP ownership, and flexible scaling.",
    perks: [
      "Full-time (160 hrs/mo) or part-time pods",
      "Direct Slack, Jira & GitHub collaboration",
      "Zero recruitment or overhead costs",
    ],
  },
  {
    title: "Hourly Support & Optimization",
    badge: "Flexible",
    desc: "On-demand engineering, SEO audits, performance rescue, bug fixes, or feature additions billed transparently by actual hours.",
    perks: [
      "Fast 24-hour turnaround SLA",
      "Detailed time logs & code reviews",
      "No long-term lock-in contracts",
    ],
  },
];

export const INDUSTRIES_SERVED = [
  "FinTech & Banking",
  "E-commerce & Retail",
  "Healthcare & Telemedicine",
  "Real Estate & PropTech",
  "Education & EdTech",
  "Logistics & Supply Chain",
  "Hospitality & Travel",
  "B2B SaaS & Enterprise",
];

// Featured 5 white service cards on the HomePage (6th card is the dark navy Quote CTA card)
export const HOME_FEATURED_SERVICES = [
  {
    slug: "website-design",
    title: "Website Design Services",
    icon: "Palette",
    summary:
      "Modern, conversion-focused website designs crafted around your brand identity, clean typography, and seamless mobile ergonomics.",
  },
  {
    slug: "website-development",
    title: "Website Development",
    icon: "Globe",
    summary:
      "Fast, secure, SEO-ready corporate websites and business portals built with modern frameworks for effortless scalability.",
  },
  {
    slug: "laravel-development",
    title: "Web Application Development",
    icon: "Layers",
    summary:
      "Custom SaaS platforms, CRMs, multi-vendor portals, and API-driven web apps engineered with React, Next.js, Node.js, and Laravel.",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Web Development",
    icon: "ShoppingCart",
    summary:
      "High-converting online stores on Shopify, WooCommerce, Magento, and custom headless stacks with seamless checkout flows.",
  },
  {
    slug: "ai-llm-application-development",
    title: "AI/ML & Data Engineering",
    icon: "BrainCircuit",
    summary:
      "Enterprise AI chatbots, RAG knowledge assistants, predictive ML pipelines, FinOps anomaly engines, and live executive BI dashboards.",
  },
];

const RAW_SERVICES = [
  // ================= WEB DEVELOPMENT (10) =================
  {
    slug: "website-development",
    title: "Website Development",
    categoryId: "web-development",
    icon: "Globe",
    shortDesc:
      "High-speed, SEO-engineered corporate and business websites built to convert visitors into long-term clients.",
    heroPitch:
      "We engineer custom websites that combine crisp modern UI, blazing-fast load speeds, clean code architecture, and built-in SEO foundations.",
    highlights: ["95+ Lighthouse Performance", "Mobile-First Architecture", "SEO & Schema Ready"],
    intro:
      "Your website is your highest-leverage sales asset. Digital Bhera builds custom business websites engineered from the ground up for speed, security, accessibility, and effortless content updates—never bloated templates that slow down your rankings.",
    offerings: [
      {
        title: "Custom Corporate Websites",
        desc: "Tailored multi-page brand websites structured around your services, authority proof, and lead capture funnels.",
      },
      {
        title: "CMS & Admin Dashboards",
        desc: "Easy-to-manage content workflows so your marketing team can publish blogs, case studies, and landing pages without coding.",
      },
      {
        title: "Core Web Vitals Optimization",
        desc: "WebP assets, lazy loading, clean bundling, and CDN caching so pages open instantaneously across Pakistan and global markets.",
      },
      {
        title: "CRM & Payment Integrations",
        desc: "Seamless wiring with WhatsApp, HubSpot, Stripe, PayFast, analytics, and automated email lead routing.",
      },
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "Node.js", "Laravel", "PostgreSQL", "Vercel", "Cloudflare"],
    faqs: [
      {
        question: "Will I be able to edit text and images myself after launch?",
        answer: "Yes. We provide either a clean CMS admin panel or structured content modules along with a short walkthrough video for your team.",
      },
      {
        question: "Do you handle domain, SSL, and cloud hosting setup?",
        answer: "Yes, we handle complete DNS configuration (Hostinger, GoDaddy, Namecheap), free HTTPS SSL certificates, and high-speed deployment.",
      },
      {
        question: "Are your websites mobile and tablet responsive?",
        answer: "Every layout is designed mobile-first and tested across iOS, Android, tablets, laptops, and ultra-wide desktops.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    categoryId: "web-development",
    icon: "ShoppingCart",
    shortDesc:
      "End-to-end online stores engineered for higher conversion rates, smooth checkouts, and effortless inventory management.",
    heroPitch:
      "Launch a fast, scalable online storefront with frictionless checkout, real-time inventory sync, and multi-currency payment gateways.",
    highlights: ["Custom & Headless Stores", "Multi-Gateway Checkout", "Conversion-Optimized UX"],
    intro:
      "Whether you are launching a D2C brand or migrating a high-SKU wholesale catalog, Digital Bhera builds robust e-commerce ecosystems designed to reduce cart abandonment and boost average order value.",
    offerings: [
      {
        title: "Custom Storefront Engineering",
        desc: "Bespoke product filtering, variant pickers, instant search, and mobile-optimized cart drawers built for speed.",
      },
      {
        title: "Multi-Vendor Marketplaces",
        desc: "Vendor onboarding portals, automated commission splitting, seller payouts, and centralized catalog moderation.",
      },
      {
        title: "Payment & Courier Integration",
        desc: "Stripe, PayPal, JazzCash, EasyPaisa, COD workflows, and automated shipping label APIs (TCS, Leopards, DHL, Aramex).",
      },
      {
        title: "ERP & Inventory Sync",
        desc: "Real-time stock alerts, warehouse synchronization, discount engines, and customer loyalty tiers.",
      },
    ],
    technologies: ["Shopify", "Next.js Commerce", "WooCommerce", "Magento", "Laravel", "Stripe", "Redis", "PostgreSQL"],
    faqs: [
      {
        question: "Which e-commerce platform do you recommend for my store?",
        answer: "We recommend Shopify for rapid D2C scaling, WooCommerce for content-heavy WordPress stores, Magento for massive B2B catalogs, and Next.js/Laravel for custom marketplaces.",
      },
      {
        question: "Can you integrate Cash on Delivery (COD) and local + international cards?",
        answer: "Yes. We support Stripe, PayPal, PayFast, Alfalah, JazzCash, EasyPaisa, and OTP-verified Cash on Delivery.",
      },
      {
        question: "How do you prevent slow page loads with thousands of products?",
        answer: "We implement indexed search, image CDN compression, server-side caching, and paginated database queries.",
      },
    ],
  },
  {
    slug: "php-web-application-development",
    title: "PHP Web Application Development",
    categoryId: "web-development",
    icon: "Code2",
    shortDesc:
      "Secure, modular PHP web portals, enterprise intranets, and legacy application modernizations built for reliability.",
    heroPitch:
      "Power complex business workflows with clean, object-oriented PHP 8+ engineering, RESTful APIs, and rock-solid database architecture.",
    highlights: ["PHP 8.3+ Best Practices", "OWASP Security Hardening", "Legacy Code Modernization"],
    intro:
      "PHP powers a vast portion of mission-critical business systems worldwide. Our backend engineers build maintainable, high-throughput PHP web applications and seamlessly upgrade legacy PHP codebases without disrupting daily operations.",
    offerings: [
      {
        title: "Custom Business Portals & ERPs",
        desc: "Role-based portals for accounting, HR, inventory, invoicing, and client self-service built to your exact operational rules.",
      },
      {
        title: "REST & GraphQL API Development",
        desc: "Fast, well-documented backend APIs serving web frontends, mobile apps, and third-party enterprise partners.",
      },
      {
        title: "Legacy PHP Upgrade & Refactoring",
        desc: "Safe migration from outdated PHP 5/7 systems to modern PHP 8.3+ with security patching and query optimization.",
      },
      {
        title: "Automated Testing & CI/CD",
        desc: "PHPUnit test coverage, automated deployment pipelines, and structured error logging for predictable releases.",
      },
    ],
    technologies: ["PHP 8.3", "Laravel", "Symfony", "MySQL", "PostgreSQL", "Redis", "Docker", "Composer"],
    faqs: [
      {
        question: "Can you take over and fix an existing PHP application built by another team?",
        answer: "Yes. We start with a structured codebase and security audit, fix critical bottlenecks first, and then roll out new features cleanly.",
      },
      {
        question: "How do you secure PHP web applications against attacks?",
        answer: "We enforce parameterized queries, CSRF protection, strict RBAC permissions, rate limiting, and encrypted credential storage.",
      },
      {
        question: "Do you provide database optimization for slow MySQL tables?",
        answer: "Yes, we profile slow queries, add composite indexes, introduce Redis caching, and optimize heavy reporting joins.",
      },
    ],
  },
  {
    slug: "magento-web-development",
    title: "Magento Web Development",
    categoryId: "web-development",
    icon: "Store",
    shortDesc:
      "Enterprise Adobe Commerce & Magento 2 storefronts with custom modules, B2B pricing tiers, and Hyva performance tuning.",
    heroPitch:
      "Harness the full enterprise capability of Magento 2 for high-volume catalogs, multi-store international brands, and complex B2B commerce.",
    highlights: ["Magento 2 / Adobe Commerce", "Custom Extension Development", "Varnish & Redis Speed"],
    intro:
      "Magento excels when your catalog, pricing rules, or multi-warehouse logistics outgrow standard platforms. Digital Bhera builds, customizes, and speeds up Magento 2 stores for B2B and enterprise retail brands.",
    offerings: [
      {
        title: "Custom Magento 2 Store Builds",
        desc: "Multi-storefront, multi-language, and multi-currency architectures built on clean Magento coding standards.",
      },
      {
        title: "Custom Module & Extension Engineering",
        desc: "Bespoke checkout steps, tier pricing engines, ERP connectors, and custom shipping calculators without core hacks.",
      },
      {
        title: "Performance & Hyva Theme Optimization",
        desc: "Full-page Varnish caching, Redis session tuning, Elasticsearch setup, and lightweight frontends for rapid load times.",
      },
      {
        title: "Security Patches & Version Upgrades",
        desc: "Zero-downtime Magento 2.4.x upgrades, staging verification, and proactive security monitoring.",
      },
    ],
    technologies: ["Magento 2", "Adobe Commerce", "PHP 8", "Hyva Theme", "Varnish", "Elasticsearch", "Redis", "MySQL"],
    faqs: [
      {
        question: "Can you speed up our existing slow Magento 2 website?",
        answer: "Yes. Through Varnish tuning, JS bundle reduction, database cleanup, and modern Hyva templates, we routinely cut Magento load times by 50%+.",
      },
      {
        question: "Do you integrate Magento with SAP, Odoo, or NetSuite?",
        answer: "Yes, we build reliable asynchronous queue-based connectors to sync orders, stock, and invoices with major ERPs.",
      },
      {
        question: "Do you handle Magento security patches?",
        answer: "We test every official Adobe security patch on staging before deploying cleanly to production.",
      },
    ],
  },
  {
    slug: "wordpress-web-development",
    title: "WordPress Web Development",
    categoryId: "web-development",
    icon: "FileCode2",
    shortDesc:
      "Bespoke WordPress themes, WooCommerce stores, custom plugins, and hardened high-speed business websites.",
    heroPitch:
      "Get the editing freedom of WordPress paired with custom agency-grade engineering, clean Gutenberg blocks, and rock-solid security.",
    highlights: ["Custom Lightweight Themes", "WooCommerce Specialists", "Hardened Security"],
    intro:
      "WordPress doesn't have to be slow or vulnerable. Digital Bhera crafts custom-engineered WordPress websites and WooCommerce stores free from bloated page builders so your site ranks higher and stays easy to manage.",
    offerings: [
      {
        title: "Custom Theme & Gutenberg Block Design",
        desc: "Pixel-accurate themes built for your brand with reusable visual blocks so editors never break page layouts.",
      },
      {
        title: "WooCommerce Store Engineering",
        desc: "Custom product templates, subscription billing, booking systems, and optimized checkout pipelines.",
      },
      {
        title: "Bespoke Plugin Development",
        desc: "Tailored WordPress plugins for CRM sync, calculators, directories, and third-party REST API integrations.",
      },
      {
        title: "Speed, Malware Cleanup & Maintenance",
        desc: "Cloudflare CDN setup, image optimization, firewall hardening, and automated daily off-site backups.",
      },
    ],
    technologies: ["WordPress", "WooCommerce", "ACF Pro", "PHP 8", "React Blocks", "MySQL", "Cloudflare", "WP-CLI"],
    faqs: [
      {
        question: "Do you use heavy multipurpose themes or custom builds?",
        answer: "We build clean, lightweight custom themes (or minimal block themes) so your site passes Core Web Vitals without unnecessary plugin bloat.",
      },
      {
        question: "Can you redesign our existing WordPress site without losing SEO rankings?",
        answer: "Yes. We map every existing URL, preserve metadata, implement 301 redirects where needed, and verify indexing post-launch.",
      },
      {
        question: "Do you offer monthly WordPress care plans?",
        answer: "Yes, covering core/plugin updates, uptime monitoring, daily backups, and priority developer support.",
      },
    ],
  },
  {
    slug: "shopify-website-development",
    title: "Shopify Website Development",
    categoryId: "web-development",
    icon: "ShoppingBag",
    shortDesc:
      "High-converting Shopify & Shopify Plus storefronts, custom Liquid/OS 2.0 themes, and private app integrations.",
    heroPitch:
      "Turn browsers into loyal buyers with bespoke Shopify Online Store 2.0 themes, fast product pages, and conversion-focused upsell flows.",
    highlights: ["Online Store 2.0 / Liquid", "Shopify Plus Ready", "CRO & Speed Tuned"],
    intro:
      "Digital Bhera helps D2C brands launch and scale high-margin Shopify stores. From bespoke Liquid section architecture and app integrations to headless Hydrogen storefronts, we focus on measurable conversion lifts.",
    offerings: [
      {
        title: "Custom Shopify OS 2.0 Theme Development",
        desc: "Modular drag-and-drop Liquid sections crafted cleanly to match your brand lookbook without third-party bloat.",
      },
      {
        title: "Store Migration to Shopify",
        desc: "Seamless migration of products, customers, order history, and SEO redirects from WooCommerce, Magento, or Wix.",
      },
      {
        title: "Custom Shopify Apps & Webhooks",
        desc: "Private apps for ERP inventory sync, custom product bundlers, wholesale pricing portals, and courier automation.",
      },
      {
        title: "Conversion Rate Optimization (CRO)",
        desc: "Sticky cart drawers, progress-bar free shipping upsells, trust micro-copy, and blazing mobile checkout speed.",
      },
    ],
    technologies: ["Shopify OS 2.0", "Liquid", "Hydrogen", "React", "GraphQL Storefront API", "Klaviyo", "Tailwind CSS"],
    faqs: [
      {
        question: "Can you customize an existing Shopify theme like Dawn or Prestige?",
        answer: "Yes. We can either build a custom theme from scratch or cleanly extend Dawn/OS 2.0 themes with custom sections and speed upgrades.",
      },
      {
        question: "Will migrating to Shopify hurt my Google traffic?",
        answer: "No—we build a complete 301 redirect matrix and preserve structured product schema so your organic rankings remain protected.",
      },
      {
        question: "Can you connect Klaviyo, Meta Pixel, and TikTok Pixel properly?",
        answer: "Yes, including server-side Conversion API (CAPI) tracking for accurate ad attribution.",
      },
    ],
  },
  {
    slug: "mlm-software-development",
    title: "MLM Software Development",
    categoryId: "web-development",
    icon: "Network",
    shortDesc:
      "Accurate, tamper-proof multi-level marketing platforms supporting Binary, Matrix, Unilevel, and Hybrid compensation plans.",
    heroPitch:
      "Automate genealogy trees, real-time commission ledgers, e-wallets, and member dashboards with enterprise-grade financial accuracy.",
    highlights: ["Binary / Matrix / Unilevel", "Real-Time E-Wallet Ledger", "Audit-Ready Security"],
    intro:
      "Direct-selling and network-marketing companies depend on error-free payout calculations and transparent member portals. Digital Bhera engineers scalable MLM software tailored to your exact compensation logic and compliance needs.",
    offerings: [
      {
        title: "Custom Compensation Plan Engines",
        desc: "Support for Binary, Unilevel, Forced Matrix, Board, Generation, and Hybrid plans with automated rank promotions.",
      },
      {
        title: "Interactive Genealogy Tree Views",
        desc: "Visual downline explorers, sponsor trees, leg volume trackers, and instant search across thousands of distributors.",
      },
      {
        title: "E-Wallet, KYC & Payout Automation",
        desc: "Double-entry wallet ledgers, TDS/tax deductions, withdrawal approvals, e-pin management, and bank/gateway payouts.",
      },
      {
        title: "Integrated E-Commerce & Replicated Sites",
        desc: "PV/BV product scoring, auto-ship subscriptions, and personalized referral links for every distributor.",
      },
    ],
    technologies: ["Laravel", "Node.js", "React", "PostgreSQL", "Redis", "REST API", "2FA Security", "AWS"],
    faqs: [
      {
        question: "Can you build a hybrid or custom compensation plan?",
        answer: "Yes. We model your exact commission formulas in unit-tested ledger services before launch so every payout is verifiable.",
      },
      {
        question: "How do you prevent double-spending or payout calculation errors?",
        answer: "We use ACID database transactions, immutable audit logs, idempotent payout jobs, and multi-level admin approval workflows.",
      },
      {
        question: "Can distributors access their dashboard from mobile phones?",
        answer: "Yes—our distributor portal is fully mobile-responsive and can also be paired with native Android/iOS apps.",
      },
    ],
  },
  {
    slug: "nodejs-development",
    title: "Node.js Development",
    categoryId: "web-development",
    icon: "Server",
    shortDesc:
      "High-concurrency Node.js backends, real-time WebSocket systems, microservices, and scalable SaaS APIs.",
    heroPitch:
      "Build event-driven, lightning-fast backend architectures capable of handling real-time dashboards, chat, and high-traffic APIs.",
    highlights: ["High-Concurrency APIs", "Real-Time WebSockets", "Cloud-Native Microservices"],
    intro:
      "Digital Bhera engineers production-ready Node.js and TypeScript backends for SaaS products, mobile apps, and real-time platforms requiring low latency and horizontal cloud scalability.",
    offerings: [
      {
        title: "REST & GraphQL API Architecture",
        desc: "Clean, versioned Express, NestJS, and Fastify APIs with OpenAPI documentation and strict schema validation.",
      },
      {
        title: "Real-Time Systems & Streaming",
        desc: "Live notifications, collaborative dashboards, tracking feeds, and chat powered by Socket.io and Redis Pub/Sub.",
      },
      {
        title: "Microservices & Background Queues",
        desc: "BullMQ worker pipelines for PDF generation, bulk emails, billing webhooks, and AI inference orchestration.",
      },
      {
        title: "Cloud DevOps & Containerization",
        desc: "Dockerized deployments on AWS, DigitalOcean, or GCP with health checks, structured telemetry, and auto-scaling.",
      },
    ],
    technologies: ["Node.js", "TypeScript", "NestJS", "Express", "PostgreSQL", "MongoDB", "Redis", "Docker"],
    faqs: [
      {
        question: "When should we choose Node.js over PHP or Python?",
        answer: "Node.js shines for real-time apps, unified JavaScript/TypeScript teams (React/Next.js), and high-concurrency I/O-heavy APIs.",
      },
      {
        question: "Do you write TypeScript and automated API tests?",
        answer: "Yes. We use TypeScript, Zod/DTO validation, and Jest/Supertest suites for reliable, refactor-safe backends.",
      },
      {
        question: "Can Node.js connect to our Python AI/ML models?",
        answer: "Absolutely—we routinely orchestrate Node.js application backends with FastAPI Python ML microservices.",
      },
    ],
  },
  {
    slug: "nextjs-development",
    title: "Next.js Development",
    categoryId: "web-development",
    icon: "Zap",
    shortDesc:
      "SSR/SSG Next.js web applications and SEO-dominant storefronts engineered for instant page transitions.",
    heroPitch:
      "Combine React's rich interactivity with server-side rendering, edge caching, and unbeatable technical SEO using Next.js.",
    highlights: ["App Router & SSR/ISR", "Top Core Web Vitals", "Headless CMS & SaaS Ready"],
    intro:
      "Modern brands need web apps that feel instantaneous like native software while ranking #1 on Google. Our Next.js engineers build server-rendered SaaS apps, marketing platforms, and headless storefronts deployed globally on Vercel and AWS.",
    offerings: [
      {
        title: "SEO-First Marketing & Content Platforms",
        desc: "Static and incremental server rendering (ISR) paired with Sanity, Strapi, or Contentful for effortless publishing.",
      },
      {
        title: "Full-Stack SaaS Dashboards",
        desc: "App Router architectures with Server Actions, role-based authentication, Stripe billing, and real-time charts.",
      },
      {
        title: "Headless E-Commerce Storefronts",
        desc: "Sub-second Shopify or Medusa storefronts delivering luxury brand experiences and higher mobile conversions.",
      },
      {
        title: "React to Next.js Migrations",
        desc: "Upgrade client-only SPAs to Next.js to dramatically improve organic indexing, LCP speed, and bundle size.",
      },
    ],
    technologies: ["Next.js", "React 18+", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Vercel", "Stripe"],
    faqs: [
      {
        question: "Why choose Next.js over a standard React SPA?",
        answer: "Next.js pre-renders HTML on the server or edge, giving search engines instant crawlable content and users much faster First Contentful Paint.",
      },
      {
        question: "Can you deploy Next.js on Vercel or our own AWS servers?",
        answer: "Yes—we deploy seamlessly to Vercel, Cloudflare, or Dockerized AWS ECS/EC2 infrastructure.",
      },
      {
        question: "Do you build multi-language (English/Arabic/Urdu) Next.js sites?",
        answer: "Yes, including complete RTL layout mirroring and localized URL routing for GCC and international audiences.",
      },
    ],
  },
  {
    slug: "laravel-development",
    title: "Laravel Development",
    categoryId: "web-development",
    icon: "Layers",
    shortDesc:
      "Enterprise Laravel web applications, multi-tenant SaaS backends, admin panels, and API platforms built cleanly.",
    heroPitch:
      "Ship secure, maintainable custom web applications faster with Laravel's expressive ecosystem and our senior backend architects.",
    highlights: ["Multi-Tenant SaaS", "Filament / Livewire / React", "Enterprise Security"],
    intro:
      "Laravel is our flagship PHP framework for complex business platforms, custom CRMs, booking engines, and B2B SaaS products. Digital Bhera pairs Laravel with React, Vue, or Filament to deliver elegant, scalable software.",
    offerings: [
      {
        title: "Custom SaaS & Multi-Tenant Apps",
        desc: "Subscription billing via Laravel Cashier/Stripe, tenant isolation, team invitations, and usage metering.",
      },
      {
        title: "Executive Admin & Operations Panels",
        desc: "Feature-rich internal portals built with Filament or Inertia + React for reporting, approvals, and workflow automation.",
      },
      {
        title: "High-Performance APIs for Mobile Apps",
        desc: "Sanctum/Passport-secured REST APIs powering Flutter, React Native, and native mobile applications.",
      },
      {
        title: "Queue Workers & Scheduled Automation",
        desc: "Laravel Horizon + Redis background processing for reports, notifications, and third-party ERP syncing.",
      },
    ],
    technologies: ["Laravel 11", "PHP 8.3", "Inertia.js", "React", "Filament", "MySQL", "Redis", "Laravel Horizon"],
    faqs: [
      {
        question: "Can Laravel handle high-traffic enterprise platforms?",
        answer: "Yes. With Octane, Redis caching, queue workers, and read-replica databases, Laravel powers high-scale production systems reliably.",
      },
      {
        question: "Can you upgrade our older Laravel 6/7/8 project to Laravel 11?",
        answer: "Yes, we perform structured step-by-step upgrades with test verification so dependencies and data stay intact.",
      },
      {
        question: "Do we get full ownership of the Git repository and source code?",
        answer: "100%. All code is pushed to your repository with clean documentation and zero vendor lock-in.",
      },
    ],
  },

  // ================= DIGITAL MARKETING (6) =================
  {
    slug: "digital-marketing-services",
    title: "Digital Marketing Services",
    categoryId: "digital-marketing",
    icon: "Megaphone",
    shortDesc:
      "Full-funnel performance marketing combining SEO, PPC, paid social, and conversion analytics to maximize ROI.",
    heroPitch:
      "Turn digital ad spend and organic search into a predictable, measurable pipeline of qualified leads and online sales.",
    highlights: ["ROI-Tracked Campaigns", "Full-Funnel Strategy", "Live Looker/BI Reporting"],
    intro:
      "A great product still needs consistent visibility. Digital Bhera aligns technical SEO, Google & Meta ads, conversion copy, and analytics dashboards into one cohesive growth engine tailored to your market.",
    offerings: [
      {
        title: "Go-To-Market Growth Strategy",
        desc: "Audience segmentation, competitor ad intelligence, funnel mapping, and channel budget allocation.",
      },
      {
        title: "Search & Paid Media Management",
        desc: "Google Search, Display, Shopping, and Meta campaigns structured around low CPA and high ROAS.",
      },
      {
        title: "Conversion Tracking & Attribution",
        desc: "GA4, Google Tag Manager, Meta CAPI, and call/WhatsApp event tracking so every rupee and dollar is accountable.",
      },
      {
        title: "Retention & Email Automation",
        desc: "Automated welcome flows, abandoned cart recovery, and newsletter sequences that multiply customer lifetime value.",
      },
    ],
    technologies: ["Google Ads", "GA4", "Tag Manager", "Meta Business Suite", "SEMrush", "Ahrefs", "Klaviyo", "Looker Studio"],
    faqs: [
      {
        question: "How will I measure the ROI of my marketing campaigns?",
        answer: "We set up live GA4 and Looker Studio dashboards showing impressions, clicks, qualified leads, cost per acquisition, and revenue.",
      },
      {
        question: "Do you work with both local Pakistani brands and international markets?",
        answer: "Yes—we run targeted campaigns across Pakistan, UAE, Saudi Arabia, UK, USA, and Canada with localized messaging.",
      },
      {
        question: "Is ad spend included in your management retainer?",
        answer: "Ad spend is billed directly to your own Google or Meta ad account for 100% transparency; our retainer covers strategy, creatives, and daily optimization.",
      },
    ],
  },
  {
    slug: "seo-friendly-web-design",
    title: "SEO Friendly Web Design",
    categoryId: "digital-marketing",
    icon: "SearchCheck",
    shortDesc:
      "Web architecture and UI design engineered from day one for Google crawlability, semantic headings, and fast Core Web Vitals.",
    heroPitch:
      "Bridge the gap between stunning design and search engine dominance with clean semantic markup and lightning-fast UX.",
    highlights: ["Clean HTML5 Semantics", "JSON-LD Rich Schema", "Sub-2s Page Speed"],
    intro:
      "Many visually flashy websites fail on Google because SEO was treated as an afterthought. Digital Bhera embeds technical SEO into wireframes, information architecture, internal linking, and responsive front-end code.",
    offerings: [
      {
        title: "Search-Intent Information Architecture",
        desc: "Keyword-mapped URL silos, clean breadcrumb trails, and logical H1–H3 hierarchies that search bots love.",
      },
      {
        title: "Core Web Vitals & Mobile Ergonomics",
        desc: "Zero layout shift (CLS), fast LCP hero rendering, compressed WebP imagery, and accessible tap targets.",
      },
      {
        title: "Structured Data & Open Graph Markup",
        desc: "Built-in Organization, Service, Product, LocalBusiness, and FAQPage JSON-LD schema for richer SERP snippets.",
      },
      {
        title: "Conversion-Focused UX Elements",
        desc: "Strategic CTA placement, trust proof, and frictionless inquiry forms that convert organic visitors into leads.",
      },
    ],
    technologies: ["Semantic HTML5", "Tailwind CSS", "Schema.org JSON-LD", "Lighthouse", "Screaming Frog", "Google Search Console"],
    faqs: [
      {
        question: "What makes a web design truly SEO-friendly?",
        answer: "Fast mobile rendering, clean crawlable HTML, logical heading structure, keyword-aligned service silos, optimized media, and valid schema markup.",
      },
      {
        question: "Can you audit and fix SEO design issues on my existing site?",
        answer: "Yes—we run a full technical & UX audit and implement layout, speed, and metadata fixes without breaking your brand look.",
      },
      {
        question: "Does SEO-friendly design guarantee instant #1 rankings?",
        answer: "It builds the essential technical foundation Google requires; pairing it with ongoing content and authority building drives top rankings.",
      },
    ],
  },
  {
    slug: "content-writing-services",
    title: "Content Writing Services",
    categoryId: "digital-marketing",
    icon: "PenTool",
    shortDesc:
      "Persuasive website copy, technical blogs, SEO landing pages, and product descriptions written for humans and search engines.",
    heroPitch:
      "Communicate your brand authority clearly with research-backed, conversion-focused copywriting that builds trust and ranks.",
    highlights: ["100% Original Copy", "SEO Keyword Mapped", "Brand Voice Consistency"],
    intro:
      "Clear words sell. Our copywriters and technical editors craft persuasive website pages, B2B case studies, high-intent blog posts, and product descriptions tailored to your audience's exact pain points.",
    offerings: [
      {
        title: "Website & Landing Page Copywriting",
        desc: "Sharp headlines, value propositions, benefit-led service pages, and clear calls-to-action built to convert.",
      },
      {
        title: "Long-Form SEO Blog Articles",
        desc: "In-depth, keyword-researched guides and thought-leadership pieces designed to earn organic traffic and backlinks.",
      },
      {
        title: "E-Commerce Product Descriptions",
        desc: "Scannable, benefit-rich product copy and category pages that boost search visibility and buyer confidence.",
      },
      {
        title: "Case Studies, Pitch Decks & Email Sequences",
        desc: "Executive-ready B2B collateral, whitepapers, and lifecycle email campaigns that nurture prospects to close.",
      },
    ],
    technologies: ["SurferSEO", "SEMrush", "Grammarly Business", "Editorial Style Guides", "GA4 Content Analytics"],
    faqs: [
      {
        question: "Do you write technical content for SaaS, software, and AI companies?",
        answer: "Yes—our writers collaborate directly with our engineers so technical blogs and service pages stay accurate and credible.",
      },
      {
        question: "Are revisions included with content packages?",
        answer: "Every deliverable includes two rounds of collaborative revisions to ensure exact tone and terminology alignment.",
      },
      {
        question: "Can you also upload and format the content directly on our website?",
        answer: "Yes, complete with internal links, meta titles, descriptions, alt text, and clean formatting.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    categoryId: "digital-marketing",
    icon: "Share2",
    shortDesc:
      "Strategic brand storytelling, scroll-stopping creatives, reels, and community management across Instagram, Facebook, LinkedIn & TikTok.",
    heroPitch:
      "Grow an engaged, loyal audience and turn social followers into paying customers with consistent, creative campaigns.",
    highlights: ["Monthly Content Calendars", "Custom Graphic & Reel Design", "Community Growth"],
    intro:
      "Consistent social presence builds brand recall long before a buyer requests a quote. Digital Bhera manages your social media calendar, branded visuals, short-form videos, and community engagement end-to-end.",
    offerings: [
      {
        title: "Channel Strategy & Monthly Calendars",
        desc: "Platform-specific content pillars mapped to product launches, seasonal promotions, and educational hooks.",
      },
      {
        title: "Branded Carousels, Graphics & Short Reels",
        desc: "Cohesive visual design systems, motion graphics, and video scripts engineered for higher saves and shares.",
      },
      {
        title: "LinkedIn B2B Executive Branding",
        desc: "Authority-building company updates and founder thought-leadership posts targeting decision-makers.",
      },
      {
        title: "Community Management & Analytics",
        desc: "Active inbox/comment engagement guidance and monthly growth reports tracking reach, engagement, and clicks.",
      },
    ],
    technologies: ["Meta Business Suite", "Instagram", "LinkedIn", "TikTok", "Figma", "Canva Pro", "Metricool"],
    faqs: [
      {
        question: "Will I approve posts before they go live?",
        answer: "Always. You receive a full content calendar with visuals and captions for review and approval before scheduling.",
      },
      {
        question: "Which platforms should my business focus on?",
        answer: "We recommend Facebook & Instagram for B2C/local brands, TikTok for viral consumer discovery, and LinkedIn for B2B & enterprise leads.",
      },
      {
        question: "Do you also create brand profile pictures, covers, and highlight icons?",
        answer: "Yes—we optimize your entire profile bio, covers, visual highlights, and CTA buttons during onboarding.",
      },
    ],
  },
  {
    slug: "facebook-marketing-advertising",
    title: "Facebook Marketing & Advertising",
    categoryId: "digital-marketing",
    icon: "Target",
    shortDesc:
      "Precision Meta Ads campaigns (Facebook & Instagram) engineered for lead generation, WhatsApp inquiries, and e-commerce ROAS.",
    heroPitch:
      "Scale profitable Facebook and Instagram ad funnels backed by Pixel/CAPI tracking, split-tested creatives, and retargeting.",
    highlights: ["Lead Gen & WhatsApp Ads", "Meta Pixel & CAPI Setup", "A/B Creative Testing"],
    intro:
      "Boosting posts wastes budget. Digital Bhera runs structured Meta Ads Manager campaigns with custom audiences, lookalike modeling, dynamic product retargeting, and disciplined daily bid management.",
    offerings: [
      {
        title: "Full-Funnel Campaign Architecture",
        desc: "Cold prospecting, mid-funnel engagement, and high-ROAS retargeting campaigns for e-commerce and service brands.",
      },
      {
        title: "Direct WhatsApp & Instant Lead Forms",
        desc: "High-intent lead funnels connecting prospects straight to your sales team on WhatsApp or CRM.",
      },
      {
        title: "High-Converting Ad Creatives & Copy",
        desc: "Multiple visual hooks, carousel offers, and persuasive ad copy variations tested systematically to lower CPL.",
      },
      {
        title: "Pixel, CAPI & Catalog Configuration",
        desc: "Server-side Conversions API setup and dynamic product feeds for accurate tracking despite browser restrictions.",
      },
    ],
    technologies: ["Meta Ads Manager", "Meta Pixel", "Conversions API (CAPI)", "WhatsApp Business API", "Looker Studio"],
    faqs: [
      {
        question: "What minimum monthly ad budget do I need to start?",
        answer: "Local service campaigns can start testing effectively around $200–$300/month in ad spend, while e-commerce scaling typically starts at $500+/month.",
      },
      {
        question: "Can you fix our disabled ad tracking or unverified domain?",
        answer: "Yes, we handle Business Manager verification, domain DNS verification, Pixel events, and CAPI setup cleanly.",
      },
      {
        question: "How quickly do Facebook Ads generate leads?",
        answer: "Initial leads usually arrive within 48–72 hours of launch, with cost-per-lead stabilizing over the first 2–3 weeks of optimization.",
      },
    ],
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    categoryId: "digital-marketing",
    icon: "TrendingUp",
    shortDesc:
      "White-hat Technical, On-Page, Local, and Authority SEO strategies that drive compounding organic traffic and inbound leads.",
    heroPitch:
      "Outrank competitors on Google with data-driven keyword research, technical fixes, authoritative content, and local map pack SEO.",
    highlights: ["100% White-Hat SEO", "Technical & On-Page Audits", "Local & Global Rankings"],
    intro:
      "Organic search delivers the highest long-term ROI in digital marketing. Digital Bhera executes transparent, penalty-safe SEO campaigns that improve crawl health, capture commercial search intent, and grow monthly revenue.",
    offerings: [
      {
        title: "Technical SEO & Site Health Fixes",
        desc: "Crawl budget cleanup, XML sitemaps, canonical tags, redirect chains, Core Web Vitals, and schema implementation.",
      },
      {
        title: "Commercial Keyword & On-Page SEO",
        desc: "Competitor gap analysis, search-intent mapping, and conversion-tuned meta titles, headings, and internal links.",
      },
      {
        title: "Local SEO & Google Business Profile",
        desc: "Map pack optimization, NAP consistency, local citations, and review strategies to dominate regional searches.",
      },
      {
        title: "Digital PR & Authority Link Building",
        desc: "White-hat editorial outreach, industry directory placements, and linkable content assets—never spammy link farms.",
      },
    ],
    technologies: ["Google Search Console", "Ahrefs", "SEMrush", "Screaming Frog", "GA4", "Schema Markup", "PageSpeed Insights"],
    faqs: [
      {
        question: "How long does SEO take to show measurable results?",
        answer: "Technical fixes and local SEO often show movement within 4–8 weeks, while competitive national or global keywords compound significantly over 3–6 months.",
      },
      {
        question: "Do you provide monthly keyword ranking and traffic reports?",
        answer: "Yes. You receive a clear monthly report tracking keyword positions, organic clicks, conversions, and exact tasks completed.",
      },
      {
        question: "Do you use safe white-hat SEO practices?",
        answer: "Strictly white-hat. We follow Google Search Essentials so your rankings grow sustainably through algorithm updates.",
      },
    ],
  },

  // ================= WEB DESIGN (7) =================
  {
    slug: "website-design",
    title: "Website Design",
    categoryId: "web-design",
    icon: "Palette",
    shortDesc:
      "Bespoke, brand-aligned UI/UX website designs in Figma crafted to elevate credibility and guide visitors smoothly to action.",
    heroPitch:
      "Make an unforgettable first impression with clean visual hierarchy, refined typography, and intuitive user journeys.",
    highlights: ["Custom Figma Design Systems", "Conversion-Driven Layouts", "WCAG Accessible Contrast"],
    intro:
      "Users judge your business credibility in less than a second. Digital Bhera designs tailored, modern websites that visually reflect your brand's authority and simplify every path from discovery to inquiry.",
    offerings: [
      {
        title: "UX Research & Wireframing",
        desc: "User-flow mapping and low-fidelity page blueprints that validate hierarchy before visual styling starts.",
      },
      {
        title: "High-Fidelity UI Design in Figma",
        desc: "Pixel-accurate desktop, tablet, and mobile screens with reusable components, typography scales, and color tokens.",
      },
      {
        title: "Interactive Clickable Prototypes",
        desc: "Test navigation, mega menus, modals, and form interactions directly in your browser before a single line of code is written.",
      },
      {
        title: "Developer-Ready Handoff & Front-End Build",
        desc: "Clean design tokens or full React/Tailwind implementation directly by our in-house engineering team.",
      },
    ],
    technologies: ["Figma", "Design Systems", "Tailwind CSS", "Interactive Prototyping", "WCAG 2.1 AA", "Responsive Grids"],
    faqs: [
      {
        question: "Will I receive the original Figma source files?",
        answer: "Yes, upon project completion you receive full ownership of the organized Figma file, component library, and exported assets.",
      },
      {
        question: "Can you design around our existing logo and brand colors?",
        answer: "Absolutely—we extend your existing brand identity into a crisp digital design system or refresh it if needed.",
      },
      {
        question: "How many design revision rounds are included?",
        answer: "We work collaboratively from wireframe to final UI and include generous revision cycles at each milestone so you love the result.",
      },
    ],
  },
  {
    slug: "responsive-web-design",
    title: "Responsive Web Design",
    categoryId: "web-design",
    icon: "Smartphone",
    shortDesc:
      "Fluid, mobile-first interfaces that adapt seamlessly across smartphones, tablets, laptops, and 4K displays.",
    heroPitch:
      "Over 70% of web traffic happens on mobile—ensure your site feels crisp, fast, and effortless on every screen size.",
    highlights: ["Mobile-First Breakpoints", "Touch-Friendly Navigation", "Cross-Browser Tested"],
    intro:
      "Pinch-zooming and broken layouts cost you leads instantly. Digital Bhera designs and codes fluid responsive layouts using modern CSS Grid, Flexbox, and Tailwind CSS so every button, table, and card works naturally on any device.",
    offerings: [
      {
        title: "Mobile-First UX Ergonomics",
        desc: "Thumb-friendly navigation drawers, sticky mobile CTAs, readable font scaling, and frictionless mobile forms.",
      },
      {
        title: "Fluid Grid & Component Layouts",
        desc: "Adaptive cards, collapsible accordions, and responsive tables that never cause horizontal page overflow.",
      },
      {
        title: "Adaptive Media & Retina Graphics",
        desc: "Responsive WebP srcsets and sharp vector SVG iconography that look crystal clear on high-DPI displays.",
      },
      {
        title: "Real-Device QA Verification",
        desc: "Testing across Chrome, Safari, Firefox, Edge, iOS, and Android viewports prior to deployment.",
      },
    ],
    technologies: ["HTML5", "Tailwind CSS", "CSS Grid / Flexbox", "React", "Responsive Images", "BrowserStack QA"],
    faqs: [
      {
        question: "Can you make my existing desktop-only website mobile responsive?",
        answer: "Yes. We can refactor your current CSS/templates into a fully responsive experience without needing to rebuild your backend.",
      },
      {
        question: "Does responsive design improve Google search rankings?",
        answer: "Yes—Google uses mobile-first indexing, meaning your mobile usability directly impacts your search rankings.",
      },
      {
        question: "How do you handle complex mega menus on mobile devices?",
        answer: "We convert multi-column desktop mega menus into clean, accessible slide-out accordion drawers on mobile screens.",
      },
    ],
  },
  {
    slug: "responsive-psd-design",
    title: "Responsive PSD Design",
    categoryId: "web-design",
    icon: "FileImage",
    shortDesc:
      "Pixel-faithful conversion of PSD, Figma, Sketch, or XD layouts into clean, semantic, W3C-valid responsive HTML/React code.",
    heroPitch:
      "Have designs ready? We transform your PSD, Figma, or XD mockups into blazing-fast, responsive front-end code.",
    highlights: ["Pixel-Perfect Markup", "Tailwind / React / HTML5", "Fast Turnaround"],
    intro:
      "Digital Bhera bridges the gap between design mockups and production code. Send us your layered PSD, Figma, Adobe XD, or Sketch files and receive clean, modular, responsive front-end builds ready for any backend or CMS.",
    offerings: [
      {
        title: "PSD / Figma to HTML5 & Tailwind CSS",
        desc: "Hand-coded, semantic, cleanly commented markup matching every spacing token, shadow, and hover state.",
      },
      {
        title: "Design to React / Next.js Components",
        desc: "Reusable JSX component architectures with smooth animations, accessible modals, and clean state hooks.",
      },
      {
        title: "Design to WordPress / Shopify Theme",
        desc: "Dynamic CMS templates wired cleanly so non-technical teams can manage every converted section.",
      },
      {
        title: "Retina Asset Slicing & Optimization",
        desc: "SVG extraction, WebP image compression, and Google Fonts optimization for top Lighthouse scores.",
      },
    ],
    technologies: ["Figma", "Adobe Photoshop (PSD)", "HTML5", "Tailwind CSS", "React", "Next.js", "WordPress", "Liquid"],
    faqs: [
      {
        question: "What design file formats do you accept?",
        answer: "We accept Figma links, Adobe PSD, Adobe XD, Sketch, Illustrator, and even detailed PDF/image blueprints.",
      },
      {
        question: "What if my PSD only includes desktop layouts?",
        answer: "Our front-end UI engineers thoughtfully craft matching tablet and mobile responsive views using your desktop visual system.",
      },
      {
        question: "Will the converted code be clean and easy for our backend team to integrate?",
        answer: "Yes—zero bloated auto-generated code; everything is cleanly structured, modular, and version-controlled.",
      },
    ],
  },
  {
    slug: "custom-outsource-web-design",
    title: "Custom & Outsource Web Design",
    categoryId: "web-design",
    icon: "Users",
    shortDesc:
      "White-label design and front-end outsourcing pods for digital agencies, studios, and global startups under strict NDA.",
    heroPitch:
      "Expand your agency's design and engineering capacity instantly with reliable, NDA-protected white-label web design teams.",
    highlights: ["100% White-Label & NDA", "Agency-Grade Quality", "Flexible Retainer Pods"],
    intro:
      "Growing agencies in the UK, USA, UAE, and Europe partner with Digital Bhera as their quiet production studio. We deliver polished client websites on time under your brand name with predictable wholesale margins.",
    offerings: [
      {
        title: "White-Label Figma UI/UX Production",
        desc: "Deliver agency-ready website designs, client prototypes, and brand systems without hiring full-time overhead.",
      },
      {
        title: "Overflow Front-End & CMS Builds",
        desc: "Hand off approved client designs and receive QA-tested React, Next.js, WordPress, or Shopify builds.",
      },
      {
        title: "Strict NDA & IP Confidentiality",
        desc: "Your clients stay 100% yours. We work silently behind your project management tools and brand identity.",
      },
      {
        title: "Dedicated Agency Account Lead",
        desc: "Single point of communication, timezone-aligned check-ins, and clear sprint delivery commitments.",
      },
    ],
    technologies: ["Figma", "React", "Next.js", "Tailwind CSS", "WordPress", "Shopify", "Slack / Jira / Linear"],
    faqs: [
      {
        question: "Do you sign Non-Disclosure Agreements (NDAs)?",
        answer: "Yes, we sign mutual NDAs and non-solicitation agreements before viewing any client brief or asset.",
      },
      {
        question: "Can we hire you per project or on a monthly agency retainer?",
        answer: "Both options are available—start with a single pilot project and transition to a dedicated monthly pod as volume grows.",
      },
      {
        question: "How do you communicate with our agency producers?",
        answer: "We plug directly into your Slack, ClickUp, Trello, Asana, or Jira boards with daily async updates.",
      },
    ],
  },
  {
    slug: "ecommerce-website-design",
    title: "E-commerce Website Design",
    categoryId: "web-design",
    icon: "LayoutGrid",
    shortDesc:
      "High-converting retail UI/UX design engineered to showcase products beautifully and eliminate checkout friction.",
    heroPitch:
      "Design an online shopping experience that builds instant buyer trust, elevates product appeal, and maximizes checkout completion.",
    highlights: ["Conversion-First Product Pages", "Smart Filtering & Cart UX", "Mobile Shopping Focus"],
    intro:
      "Great e-commerce design blends editorial polish with ruthless usability. Digital Bhera crafts storefront interfaces that highlight product value, simplify variant selection, and turn casual visitors into repeat buyers.",
    offerings: [
      {
        title: "High-Converting Product Detail Pages (PDPs)",
        desc: "Clear photography galleries, size guides, trust badges, reviews, and sticky add-to-cart controls.",
      },
      {
        title: "Intuitive Collection & Mega Menu UX",
        desc: "Multi-facet filters, visual category thumbnails, and instant predictive search for effortless catalog discovery.",
      },
      {
        title: "Slide-Out Cart & Upsell Design",
        desc: "Frictionless cart drawers featuring free-shipping meters, cross-sell bundles, and promo code clarity.",
      },
      {
        title: "Mobile Checkout Ergonomics",
        desc: "Streamlined multi-step or one-page checkout flows designed to minimize form drop-off on smartphones.",
      },
    ],
    technologies: ["Figma", "CRO Best Practices", "Shopify UI", "WooCommerce UI", "Headless React", "Hotjar Insights"],
    faqs: [
      {
        question: "Can you redesign just our product pages and checkout to lift conversion?",
        answer: "Yes—targeted PDP and cart/checkout UI redesigns often produce the fastest measurable revenue increase.",
      },
      {
        question: "Do you design dark-luxury as well as clean minimalist storefronts?",
        answer: "Yes, every storefront visual language is custom-tailored to your brand category, price point, and buyer demographic.",
      },
      {
        question: "Can your team also code the approved e-commerce design?",
        answer: "Yes, our developers implement the exact Figma system directly into Shopify, WooCommerce, Magento, or custom Next.js.",
      },
    ],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    categoryId: "web-design",
    icon: "RefreshCw",
    shortDesc:
      "Transform outdated, slow, or low-converting websites into modern, fast, authority-building digital storefronts.",
    heroPitch:
      "Modernize your brand online while preserving hard-earned SEO equity, improving load speed, and doubling lead conversion.",
    highlights: ["Zero SEO Traffic Loss", "Modern UI & Speed Overhaul", "Higher Lead Conversion"],
    intro:
      "An outdated website quietly pushes prospects toward modern competitors. Digital Bhera audits what works on your current site, removes friction, and relaunches a crisp, high-performing brand platform.",
    offerings: [
      {
        title: "UX, Speed & Conversion Audit",
        desc: "We pinpoint exact drop-off bottlenecks, dated visual patterns, and mobile usability gaps before redesigning.",
      },
      {
        title: "Complete Visual & Structural Refresh",
        desc: "Modern typography, structured service hierarchy, updated brand visuals, and persuasive social proof sections.",
      },
      {
        title: "SEO Equity & 301 Redirect Protection",
        desc: "Full URL mapping, metadata preservation, and structured schema upgrades so Google rankings climb after launch.",
      },
      {
        title: "Zero-Downtime Launch & Migration",
        desc: "Staged preview testing followed by a smooth DNS cutover with analytics verification.",
      },
    ],
    technologies: ["Figma", "React / Next.js", "Tailwind CSS", "WordPress", "Screaming Frog", "Google Analytics 4"],
    faqs: [
      {
        question: "Will my current website go offline during the redesign?",
        answer: "No. We design, build, and test the entire new site on a private staging URL before switching live cleanly.",
      },
      {
        question: "Can we keep our existing blog posts and domain authority?",
        answer: "Yes—we migrate all valuable content cleanly and implement exact redirects to safeguard your organic traffic.",
      },
      {
        question: "How do I know if I need a redesign vs. minor tweaks?",
        answer: "If your site isn't mobile-friendly, loads slowly, looks older than 3–4 years, or fails to generate inquiries, a full redesign delivers far stronger ROI.",
      },
    ],
  },
  {
    slug: "landing-page-design",
    title: "Landing Page Design",
    categoryId: "web-design",
    icon: "MousePointerClick",
    shortDesc:
      "Laser-focused, high-converting campaign landing pages engineered for Google Ads, Meta Ads, and product launches.",
    heroPitch:
      "Stop sending paid ad traffic to generic homepages—convert more clicks into booked calls and sales with dedicated landing pages.",
    highlights: ["Built for Paid Ad ROAS", "Sub-Second Load Speed", "A/B Test Ready"],
    intro:
      "Every paid click costs money. Digital Bhera designs and builds persuasion-driven landing pages with crystal-clear value propositions, social proof, and zero navigation distractions to maximize your conversion rate.",
    offerings: [
      {
        title: "Above-the-Fold Conversion Hooks",
        desc: "High-impact headlines, benefit bullets, visual proof, and clear primary CTAs visible immediately on desktop and mobile.",
      },
      {
        title: "Lead Capture & WhatsApp Micro-Funnels",
        desc: "Multi-step quote forms, calendar booking embeds, and instant WhatsApp triggers wired to your CRM.",
      },
      {
        title: "Ad-Message Match & Trust Architecture",
        desc: "Tailored copy aligned directly with your Google or Facebook ad sets to raise Quality Score and cut CPC.",
      },
      {
        title: "Conversion Pixel & Heatmap Readiness",
        desc: "GA4 events, Meta Pixel, and Microsoft Clarity/Hotjar integration for continuous A/B conversion gains.",
      },
    ],
    technologies: ["Figma", "React", "Next.js", "Tailwind CSS", "GA4", "Meta Pixel", "Google Tag Manager"],
    faqs: [
      {
        question: "How fast can you design and launch a campaign landing page?",
        answer: "Most standalone high-converting landing pages are designed, developed, and live within 4 to 7 business days.",
      },
      {
        question: "Do you also write the persuasive landing page copy?",
        answer: "Yes—our packages include conversion-focused copywriting tailored to your offer and target audience.",
      },
      {
        question: "Can we create multiple landing page variations for A/B testing?",
        answer: "Absolutely. We build modular sections so you can test headlines, offers, and hero layouts effortlessly.",
      },
    ],
  },

  // ================= MOBILE APPS (5) =================
  {
    slug: "react-native-app-development",
    title: "React Native App Development",
    categoryId: "mobile-apps",
    icon: "Smartphone",
    shortDesc:
      "Cross-platform iOS and Android apps built with React Native and Expo for native-like speed and faster time-to-market.",
    heroPitch:
      "Ship polished iOS and Android mobile products from a single unified JavaScript/TypeScript codebase without sacrificing smooth 60fps UX.",
    highlights: ["Single iOS & Android Codebase", "Native Performance & APIs", "App Store & Play Launch"],
    intro:
      "React Native lets startups and enterprises ship twice as fast across iOS and Android while sharing business logic with React web apps. Digital Bhera builds production mobile apps ready for scale.",
    offerings: [
      {
        title: "Cross-Platform Consumer & B2B Apps",
        desc: "E-commerce, booking, fintech, delivery, and SaaS companion apps with fluid gestures and crisp UI.",
      },
      {
        title: "Offline-First & Real-Time Sync",
        desc: "Local storage caching, WebSocket live updates, push notifications (FCM/APNs), and biometric login.",
      },
      {
        title: "Native Module & Hardware Integration",
        desc: "Camera/QR scanning, GPS live tracking, Apple Pay/Google Pay, and Bluetooth/IoT device bridges.",
      },
      {
        title: "Store Submission & OTA Updates",
        desc: "End-to-end App Store and Google Play compliance, EAS CI/CD pipelines, and instant over-the-air hotfixes.",
      },
    ],
    technologies: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Firebase", "REST / GraphQL", "Node.js"],
    faqs: [
      {
        question: "Is React Native suitable for complex apps with maps and payments?",
        answer: "Yes. React Native natively bridges Google Maps, Apple/Google Pay, Stripe, cameras, and push notifications smoothly.",
      },
      {
        question: "How much budget does React Native save compared to two separate native apps?",
        answer: "Typically 35% to 45% in development and ongoing maintenance costs by sharing ~90% of the codebase.",
      },
      {
        question: "Do you handle Google Play and Apple App Store publishing?",
        answer: "Yes—we prepare store screenshots, privacy disclosures, review builds, and guide you cleanly through approval.",
      },
    ],
  },
  {
    slug: "flutter-app-development",
    title: "Flutter App Development",
    categoryId: "mobile-apps",
    icon: "TabletSmartphone",
    shortDesc:
      "Visually expressive, ultra-smooth Flutter applications for iOS, Android, and Web powered by Google's Dart engine.",
    heroPitch:
      "Deliver pixel-consistent, 60/120fps animated mobile experiences across Android and iOS with clean Flutter architecture.",
    highlights: ["60/120fps Impeller Rendering", "Pixel-Consistent UI", "Clean BLoC / Riverpod"],
    intro:
      "Flutter renders every pixel directly on screen, delivering smooth animations and identical visual fidelity across every Android and iOS device. Digital Bhera builds scalable Flutter apps backed by clean state management and secure cloud APIs.",
    offerings: [
      {
        title: "Custom Branded Flutter UI",
        desc: "Smooth micro-animations, custom navigation patterns, dark/light themes, and full RTL/Arabic/Urdu localization.",
      },
      {
        title: "Scalable BLoC & Riverpod Architecture",
        desc: "Clean layered architecture separating UI, domain logic, and API repositories for long-term maintainability.",
      },
      {
        title: "Multi-Role On-Demand Apps",
        desc: "Customer, driver/provider, and admin apps with real-time map tracking, chat, and automated billing.",
      },
      {
        title: "Backend API & Firebase Integration",
        desc: "Seamless wiring with Laravel, Node.js, FastAPI, Supabase, or Firebase Auth, Firestore, and Analytics.",
      },
    ],
    technologies: ["Flutter", "Dart", "Riverpod / BLoC", "Firebase", "Supabase", "Google Maps SDK", "Stripe"],
    faqs: [
      {
        question: "Should I pick Flutter or React Native for my mobile app?",
        answer: "Choose Flutter for rich custom animations and pixel-identical UI across devices; choose React Native if your team already invests heavily in JavaScript/React.",
      },
      {
        question: "Can a Flutter app also support tablets and web dashboards?",
        answer: "Yes, Flutter's adaptive layout system scales cleanly across phones, tablets, and companion web portals.",
      },
      {
        question: "Do you build the backend server and admin panel too?",
        answer: "Yes—we deliver the complete ecosystem: Flutter mobile app, cloud API backend, and web admin dashboard.",
      },
    ],
  },
  {
    slug: "android-app-development",
    title: "Android App Development",
    categoryId: "mobile-apps",
    icon: "Cpu",
    shortDesc:
      "Native Kotlin and Jetpack Compose Android applications engineered for top reliability across all device tiers.",
    heroPitch:
      "Build rock-solid native Android applications optimized for battery efficiency, hardware APIs, and Google Play success.",
    highlights: ["Kotlin & Jetpack Compose", "Material Design 3", "Play Store Compliant"],
    intro:
      "For products demanding deep Android OS integration, background services, or hardware performance, our native Android engineers build modern Kotlin applications tested across Samsung, Pixel, Xiaomi, and budget devices.",
    offerings: [
      {
        title: "Modern Kotlin & Jetpack Compose UI",
        desc: "Crisp Material You interfaces with smooth transitions, accessibility support, and adaptive layouts.",
      },
      {
        title: "Hardware, Sensors & Background Services",
        desc: "Reliable GPS geofencing, NFC, BLE wearables, camera ML Kit, and offline Room SQLite sync.",
      },
      {
        title: "Enterprise & Field-Force Android Apps",
        desc: "POS terminals, warehouse barcode scanners, and logistics tracking apps built for rugged daily use.",
      },
      {
        title: "Play Console Release & Crashlytics Tuning",
        desc: "Automated App Bundle builds, target SDK compliance, and 99.8%+ crash-free session monitoring.",
      },
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Android SDK", "Room DB", "Coroutines", "Firebase Crashlytics", "REST APIs"],
    faqs: [
      {
        question: "Do you test Android apps on lower-RAM phones as well as flagships?",
        answer: "Yes—we profile memory, APK/AAB size, and frame drops across entry-level, mid-range, and flagship Android devices.",
      },
      {
        question: "Can you update our older Java Android app to meet Google Play's latest API policy?",
        answer: "Yes. We modernize target SDK versions, resolve policy warnings, and incrementally migrate Java modules to Kotlin.",
      },
      {
        question: "Can you integrate local Pakistani and international payment SDKs?",
        answer: "Yes, including Google Play Billing, Stripe, PayFast, JazzCash, and EasyPaisa integrations.",
      },
    ],
  },
  {
    slug: "ios-app-development",
    title: "iOS App Development",
    categoryId: "mobile-apps",
    icon: "AppWindow",
    shortDesc:
      "Refined native Swift and SwiftUI iPhone & iPad apps crafted strictly to Apple's Human Interface Guidelines.",
    heroPitch:
      "Deliver luxury-grade Apple ecosystem experiences with native Swift performance, Face ID security, and Apple Pay.",
    highlights: ["Swift & SwiftUI Native", "Apple HIG Precision", "App Store Review Ready"],
    intro:
      "iOS users expect effortless polish and strict privacy. Digital Bhera crafts native Swift and SwiftUI applications engineered for iPhone, iPad, and Apple Watch with seamless cloud synchronization.",
    offerings: [
      {
        title: "Native SwiftUI & UIKit Engineering",
        desc: "Fluid native navigation, haptic feedback, dynamic type, and dark mode built to Apple's exact standards.",
      },
      {
        title: "Apple Pay, In-App Purchases & StoreKit 2",
        desc: "Frictionless subscription paywalls, receipt validation, and secure Apple Pay checkout flows.",
      },
      {
        title: "CoreML, HealthKit & Biometric Security",
        desc: "Face ID / Touch ID protection, Keychain encryption, and on-device machine learning capabilities.",
      },
      {
        title: "TestFlight Beta & App Store Launch",
        desc: "Structured TestFlight QA cycles and full compliance with Apple App Store Review Guidelines.",
      },
    ],
    technologies: ["Swift", "SwiftUI", "Combine", "StoreKit 2", "CoreData", "TestFlight", "Xcode Cloud"],
    faqs: [
      {
        question: "Will you help us pass Apple's strict App Store review process?",
        answer: "Yes. We follow Apple's guidelines from day one—covering Sign in with Apple, privacy manifests, and account deletion rules.",
      },
      {
        question: "Do I need my own Apple Developer account?",
        answer: "Yes, we guide you through registering your organization's Apple Developer account so your brand owns the app listing directly.",
      },
      {
        question: "Can you build both iPhone and iPad layouts?",
        answer: "Yes, SwiftUI lets us deliver tailored split-view iPad ergonomics alongside crisp iPhone layouts.",
      },
    ],
  },
  {
    slug: "mobile-game-development",
    title: "Mobile Game Development",
    categoryId: "mobile-apps",
    icon: "Gamepad2",
    shortDesc:
      "Engaging 2D & 3D casual, hyper-casual, educational, and multiplayer mobile games built with Unity for Android & iOS.",
    heroPitch:
      "Bring playable worlds to life with smooth 60fps gameplay, retention loops, leaderboards, and balanced monetization.",
    highlights: ["Unity 2D & 3D Engine", "Multiplayer & Leaderboards", "AdMob & IAP Monetization"],
    intro:
      "From interactive educational games and puzzle mechanics to multiplayer arcade titles, Digital Bhera combines game design, art pipelines, and Unity engineering to ship fun, lightweight mobile games.",
    offerings: [
      {
        title: "2D & 3D Game Prototyping & Production",
        desc: "Playable mechanics prototypes, level design, physics tuning, particle effects, and sound integration.",
      },
      {
        title: "Multiplayer, Leaderboards & Cloud Saves",
        desc: "Real-time PvP lobbies, daily challenges, Google Play Games / Game Center sync, and anti-cheat validation.",
      },
      {
        title: "Balanced Monetization Architecture",
        desc: "Non-intrusive rewarded video ads (AdMob/Unity Ads), cosmetic skins, and StoreKit/Play Billing IAPs.",
      },
      {
        title: "Performance & Frame-Rate Optimization",
        desc: "Texture compression, draw-call batching, and low-heat battery optimization for broad device reach.",
      },
    ],
    technologies: ["Unity", "C#", "Photon Multiplayer", "PlayFab", "Firebase Analytics", "AdMob / Mediation", "Blender"],
    faqs: [
      {
        question: "Can you build a playable MVP prototype before full game production?",
        answer: "Yes—starting with a 2–3 week core-loop playable prototype lets you validate fun and retention before investing in full levels.",
      },
      {
        question: "Do you handle game UI, art assets, and sound effects too?",
        answer: "Yes, we handle end-to-end game UI, 2D/3D asset production, animations, and audio polish.",
      },
      {
        question: "Can one Unity project publish to both Google Play and the Apple App Store?",
        answer: "Yes, Unity compiles natively for both Android and iOS from a shared C# game codebase.",
      },
    ],
  },

  // ================= AI/ML & DATA ANALYSIS (5) =================
  {
    slug: "ai-llm-application-development",
    title: "AI & LLM Application Development",
    categoryId: "ai-ml-data",
    icon: "BrainCircuit",
    shortDesc:
      "Custom enterprise AI assistants, RAG knowledge bases, document intelligence, and multi-agent LLM applications.",
    heroPitch:
      "Deploy secure, hallucination-controlled AI applications trained on your company's private documents, databases, and workflows.",
    highlights: ["Private RAG & Vector Search", "OpenAI / Gemini / Open-Weights", "Guardrails & Citations"],
    intro:
      "Generic chatbots aren't enough for real businesses. Led by our AI Research & Engineering team, Digital Bhera builds production LLM applications grounded strictly in your private data with source citations, access controls, and predictable token costs.",
    offerings: [
      {
        title: "Private RAG Knowledge Assistants",
        desc: "Chat securely with PDFs, SOPs, legal contracts, and SQL databases using hybrid semantic + keyword retrieval.",
      },
      {
        title: "Customer Support & Sales AI Agents",
        desc: "24/7 website and WhatsApp AI assistants capable of answering product queries, qualifying leads, and booking calls.",
      },
      {
        title: "Document AI & OCR Extraction",
        desc: "Automated parsing of invoices, KYC IDs, medical forms, and purchase orders directly into structured ERP records.",
      },
      {
        title: "Evaluation, Guardrails & Cost Control",
        desc: "Prompt evaluation pipelines, PII redaction, model routing, and semantic caching to keep latency and API bills low.",
      },
    ],
    technologies: ["Python", "FastAPI", "LangGraph", "OpenAI / Gemini APIs", "Llama / vLLM", "pgvector", "Qdrant", "React"],
    faqs: [
      {
        question: "Will our private business data be used to train public AI models?",
        answer: "No. We deploy via zero-data-retention enterprise APIs or self-hosted open-weight models inside your own cloud VPC.",
      },
      {
        question: "How do you prevent the AI assistant from making up answers?",
        answer: "We implement strict Retrieval-Augmented Generation (RAG) with inline document citations, confidence thresholds, and fallback human handoffs.",
      },
      {
        question: "Can you integrate an AI assistant into our existing web app or WhatsApp?",
        answer: "Yes—we deploy clean REST/WebSocket APIs and embeddable widgets directly into your website, CRM, or WhatsApp Business.",
      },
    ],
  },
  {
    slug: "machine-learning-predictive-modeling",
    title: "Machine Learning & Predictive Modeling",
    categoryId: "ai-ml-data",
    icon: "Activity",
    shortDesc:
      "Custom forecasting, churn prediction, credit scoring, recommendation engines, and production MLOps pipelines.",
    heroPitch:
      "Turn historical operational data into accurate forecasts, risk scores, and automated decision engines deployed in production.",
    highlights: ["Demand & Revenue Forecasting", "PyTorch & Scikit-Learn", "Drift-Monitored MLOps"],
    intro:
      "Notebooks sitting on a laptop never generate ROI. Digital Bhera takes machine learning all the way from exploratory feature engineering and statistical validation to containerized APIs with live model-drift monitoring.",
    offerings: [
      {
        title: "Time-Series & Demand Forecasting",
        desc: "Predict inventory demand, cashflow, staffing needs, and seasonal sales spikes with calibrated confidence intervals.",
      },
      {
        title: "Churn, Lead & Risk Scoring Models",
        desc: "Identify at-risk subscribers, high-value leads, or fraudulent transactions early using explainable SHAP insights.",
      },
      {
        title: "Personalization & Recommendation Systems",
        desc: "Boost e-commerce and content engagement with tailored product rankings and dynamic pricing models.",
      },
      {
        title: "Production MLOps & Drift Detection",
        desc: "Automated retraining pipelines, model registries, A/B shadow deployments, and real-time data-drift alerts.",
      },
    ],
    technologies: ["Python", "PyTorch", "XGBoost / LightGBM", "Scikit-Learn", "MLflow", "FastAPI", "Docker", "PostgreSQL"],
    faqs: [
      {
        question: "How much historical data do we need to build a reliable ML model?",
        answer: "We begin with a quick data readiness audit—even smaller structured datasets can yield strong statistical baselines when combined with careful feature engineering.",
      },
      {
        question: "Will business stakeholders understand why a model makes a prediction?",
        answer: "Yes. We prioritize explainable ML (SHAP/feature attribution) so executives and analysts can audit every score.",
      },
      {
        question: "How do you keep models accurate as market patterns change?",
        answer: "We deploy automated data-drift and accuracy monitors that alert your team or trigger scheduled retraining.",
      },
    ],
  },
  {
    slug: "data-science-bi-dashboards",
    title: "Data Science & BI Dashboards",
    categoryId: "ai-ml-data",
    icon: "BarChart3",
    shortDesc:
      "Executive Power BI, Tableau, Qlik Sense, and custom React analytics dashboards backed by clean automated ETL pipelines.",
    heroPitch:
      "Eliminate manual spreadsheets—give leadership a single, real-time source of truth across sales, finance, and operations.",
    highlights: ["Automated ETL Pipelines", "Power BI / Qlik / Custom Web BI", "Real-Time KPI Alerts"],
    intro:
      "Growing companies drown in scattered CSV exports across ERPs, CRMs, ad accounts, and billing tools. Digital Bhera unifies your data into clean analytical warehouses and executive dashboards updated automatically.",
    offerings: [
      {
        title: "Modern Data Warehousing & ETL",
        desc: "Automated ingestion and transformation pipelines using Python, dbt, and SQL into PostgreSQL, BigQuery, or Snowflake.",
      },
      {
        title: "Executive BI Dashboards",
        desc: "Interactive drill-down dashboards in Power BI, Qlik Sense, Tableau, or Looker Studio tailored for C-suite decisions.",
      },
      {
        title: "Embedded Customer-Facing Analytics",
        desc: "Custom React/Recharts/D3 analytics portals built directly inside your SaaS application for your end clients.",
      },
      {
        title: "KPI Definition & Data Quality Governance",
        desc: "Standardized revenue, cohort retention, unit economics, and automated anomaly checks across all departments.",
      },
    ],
    technologies: ["Python", "SQL", "Power BI", "Qlik Sense", "dbt", "BigQuery", "PostgreSQL", "React Charts"],
    faqs: [
      {
        question: "Can you connect our Shopify, QuickBooks, CRM, and Excel sheets into one dashboard?",
        answer: "Yes. We build automated connectors that pull, clean, and reconcile all your sources on a scheduled or real-time basis.",
      },
      {
        question: "Should we use Power BI or a custom web dashboard?",
        answer: "Power BI/Qlik is fastest for internal executive reporting; custom React dashboards are ideal when embedding analytics for external SaaS customers.",
      },
      {
        question: "Can you fix slow or inconsistent SQL reports we already have?",
        answer: "Yes—we refactor reporting queries into clean materialized views and semantic data models for instant loading.",
      },
    ],
  },
  {
    slug: "finops-anomaly-detection-systems",
    title: "FinOps & Anomaly Detection Systems",
    categoryId: "ai-ml-data",
    icon: "ShieldAlert",
    shortDesc:
      "Automated cloud cost intelligence, billing anomaly detection, and financial reconciliation engines for scaling tech teams.",
    heroPitch:
      "Stop silent cloud overspend and billing leaks with real-time statistical anomaly detection and actionable FinOps dashboards.",
    highlights: ["Multi-Cloud Cost Visibility", "Real-Time Spike Alerts", "20–40% Typical Savings"],
    intro:
      "Cloud infrastructure and high-volume payment rails create thousands of daily billing lines where misconfigurations hide for months. Digital Bhera builds specialized FinOps engines and anomaly detectors that catch spikes the moment they happen.",
    offerings: [
      {
        title: "Cloud Spend Normalization & Attribution",
        desc: "Unify AWS, Azure, GCP, and Kubernetes costs mapped cleanly to teams, products, and customer tenants.",
      },
      {
        title: "Statistical & ML Anomaly Detection",
        desc: "Real-time spike, drift, and idle-resource detection with Slack, email, and PagerDuty alerting.",
      },
      {
        title: "Unit Economics & Margin Intelligence",
        desc: "Track exact cloud and AI token cost per active user or enterprise client to protect SaaS gross margins.",
      },
      {
        title: "Automated Financial Reconciliation",
        desc: "Detect settlement discrepancies, duplicate payouts, and unusual transaction patterns across payment gateways.",
      },
    ],
    technologies: ["Python", "SQL", "AWS Cost & Usage", "Azure / GCP Billing", "FastAPI", "React", "Time-Series ML", "Slack Webhooks"],
    faqs: [
      {
        question: "How quickly can FinOps anomaly detection pay for itself?",
        answer: "Most scaling SaaS and cloud-heavy organizations uncover 20%–40% in orphaned resources and runaway queries within the first 30 days.",
      },
      {
        question: "Does this require giving write access to our production servers?",
        answer: "No. Our FinOps analytics pipelines run securely on read-only billing exports and telemetry feeds.",
      },
      {
        question: "Can it monitor LLM/OpenAI API spend alongside AWS costs?",
        answer: "Yes—we track both cloud compute and AI token spend per feature and tenant in a unified dashboard.",
      },
    ],
  },
  {
    slug: "intelligent-workflow-automation",
    title: "Intelligent Workflow Automation",
    categoryId: "ai-ml-data",
    icon: "Workflow",
    shortDesc:
      "End-to-end AI + API workflow automation eliminating repetitive manual data entry across CRM, WhatsApp, email, and ERPs.",
    heroPitch:
      "Save hundreds of team hours every month by connecting your business apps with intelligent, self-monitoring automated pipelines.",
    highlights: ["n8n / Python / Custom APIs", "WhatsApp & CRM Sync", "Human-in-the-Loop Control"],
    intro:
      "Your team shouldn't waste hours copying leads between spreadsheets, triaging emails, or generating repetitive reports. Digital Bhera builds resilient AI-assisted automations that run 24/7 with audit trails and error recovery.",
    offerings: [
      {
        title: "Sales & Lead Qualification Pipelines",
        desc: "Instant web/WhatsApp lead enrichment, AI intent scoring, CRM entry, and automated appointment scheduling.",
      },
      {
        title: "Finance, Invoicing & Back-Office Ops",
        desc: "Automated invoice parsing, approval routing, ERP data sync, and scheduled PDF report delivery.",
      },
      {
        title: "AI Email & Ticket Triage",
        desc: "Classify incoming support inquiries, draft grounded replies, and escalate urgent issues automatically.",
      },
      {
        title: "Custom Webhook & Microservice Bridges",
        desc: "Self-hosted n8n or Python automation engines with retry logic, logging, and zero bloated per-task SaaS fees.",
      },
    ],
    technologies: ["Python", "n8n", "Make / Zapier", "WhatsApp Business API", "OpenAI / Gemini", "Webhooks", "Node.js"],
    faqs: [
      {
        question: "Why use self-hosted n8n or custom Python instead of expensive Zapier plans?",
        answer: "Self-hosted workflows keep sensitive data inside your infrastructure and eliminate escalating per-task fees as volume scales.",
      },
      {
        question: "Can we include human approval steps before sensitive actions execute?",
        answer: "Yes—we build human-in-the-loop approvals via Slack, email, or dashboard buttons for financial or customer-facing actions.",
      },
      {
        question: "What happens if a third-party API goes down temporarily?",
        answer: "Every workflow includes exponential retries, dead-letter queues, and instant failure alerts so no record is ever lost.",
      },
    ],
  },
];

export const SERVICES = RAW_SERVICES.map((service) => {
  const category = SERVICE_CATEGORIES.find((c) => c.id === service.categoryId);
  return {
    ...service,
    categoryName: category ? category.name : "SERVICES",
    categoryLabel: category ? category.label : "Services",
    workflow: COMMON_WORKFLOW,
    engagementModels: ENGAGEMENT_MODELS,
    industries: INDUSTRIES_SERVED,
  };
});

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug) || null;
}

export function getServicesByCategory(categoryId) {
  if (!categoryId || categoryId === "all") return SERVICES;
  return SERVICES.filter((s) => s.categoryId === categoryId);
}

export function getRelatedServices(slug, limit = 3) {
  const current = getServiceBySlug(slug);
  if (!current) return SERVICES.slice(0, limit);
  const sameCategory = SERVICES.filter(
    (s) => s.categoryId === current.categoryId && s.slug !== slug
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = SERVICES.filter(
    (s) => s.categoryId !== current.categoryId && s.slug !== slug
  );
  return [...sameCategory, ...others].slice(0, limit);
}

// Top 5 services displayed in Global Footer
export const FOOTER_TOP_SERVICES = [
  { label: "Website Development", slug: "website-development" },
  { label: "E-commerce Development", slug: "ecommerce-development" },
  { label: "Website Design", slug: "website-design" },
  { label: "Mobile App Development", slug: "react-native-app-development" },
  { label: "AI/ML & Data Engineering", slug: "ai-llm-application-development" },
];