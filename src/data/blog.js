export const BLOG_CATEGORIES = [
  "All",
  "Web Development",
  "AI & Data Science",
  "E-commerce",
  "SEO & Growth",
];

export const BLOG_POSTS = [
  {
    slug: "how-modern-web-architecture-doubles-b2b-lead-conversion",
    title: "How Modern Web Architecture Doubles B2B Lead Conversion in 2026",
    category: "Web Development",
    date: "November 18, 2026",
    isoDate: "2026-11-18",
    readTime: "6 min read",
    author: {
      name: "Bilal Mahmood",
      role: "Lead Full-Stack & Cloud Architect",
      avatar: "/images/team/bilal.jpg",
      initials: "BM",
      bio: "Bilal leads full-stack web engineering and cloud performance optimization at Digital Bhera, helping global agencies and SaaS brands build fast, resilient platforms.",
    },
    coverImage: "/images/sections/service-web-engineering.webp",
    fallbackGradient: "from-[#0A1A4A] via-[#1D4ED8] to-[#0B2A7A]",
    excerpt:
      "Slow templates and vague messaging quietly bleed 60% of paid and organic traffic. Learn the exact speed, UX hierarchy, and trust patterns that turn visitors into booked calls.",
    tags: ["Next.js", "Core Web Vitals", "CRO", "Web Design"],
    sections: [
      {
        id: "speed-is-credibility",
        heading: "1. Page Speed Is Your First Credibility Test",
        paragraphs: [
          "When a B2B decision-maker clicks your link from Google or LinkedIn, their evaluation begins before they read a single headline. Research consistently confirms that moving mobile page load times from 4.5 seconds down to under 1.5 seconds lifts inquiry form completions by 30% to 48%.",
          "Heavy multipurpose templates packed with unused JavaScript plugins, unoptimized 4 MB PNG hero images, and render-blocking scripts destroy Largest Contentful Paint (LCP). By building modular React or Next.js frontends with WebP compression, Tailwind CSS purging, and edge CDN caching, your brand immediately feels decisive and engineering-led.",
        ],
      },
      {
        id: "above-the-fold-clarity",
        heading: "2. Above-the-Fold Clarity Beats Clever Slogans",
        paragraphs: [
          "Too many corporate websites hide what they actually sell behind abstract slogans. Within three seconds on your hero section, a prospect must understand three things: what you build, who you serve, and what action to take next.",
          "Pairing a sharp value proposition with quantifiable proof—such as years in operation, delivered projects, and verified client ratings—paired with dual CTAs (for example, exploring your portfolio alongside requesting a free quote) captures both high-intent buyers and early-stage researchers.",
        ],
      },
      {
        id: "frictionless-lead-capture",
        heading: "3. Multi-Channel, Low-Friction Lead Capture",
        paragraphs: [
          "Not every buyer wants to fill out a 12-field enterprise form on their first visit. Offering clean quote modals alongside instant WhatsApp inquiry buttons and quick appointment scheduling gives prospects control over how they start the conversation.",
          "At Digital Bhera, we also structure dedicated service landing pages for each core capability—so a founder searching for Shopify Development or AI/ML Engineering lands directly on proof, technologies, and FAQs tailored to that exact need.",
        ],
      },
      {
        id: "technical-seo-foundation",
        heading: "4. Bake Technical SEO Into the Codebase",
        paragraphs: [
          "Clean URLs, semantic HTML5 headings, dynamic meta descriptions, Open Graph previews, and JSON-LD structured data (Organization, Service, and FAQPage) aren't optional polish—they are the baseline required for consistent organic visibility.",
          "When performance, design clarity, and structured SEO work together from launch day, your website transforms from a static digital brochure into a compounding 24/7 sales engine.",
        ],
      },
    ],
  },
  {
    slug: "enterprise-rag-and-llm-apps-without-hallucinations",
    title: "Building Enterprise AI & RAG Applications Without Hallucinations",
    category: "AI & Data Science",
    date: "November 04, 2026",
    isoDate: "2026-11-04",
    readTime: "7 min read",
    author: {
      name: "Ali Raza",
      role: "AI / ML Engineer",
      avatar: "/images/team/ali-raza.jpg",
      initials: "AR",
      bio: "Ali Raza engineers production machine learning pipelines, private RAG assistants, and FinOps anomaly detection systems at Digital Bhera.",
    },
    coverImage: "/images/sections/service-ai-ml.webp",
    fallbackGradient: "from-[#0A1A4A] via-[#0284C7] to-[#0F1D4A]",
    excerpt:
      "A practical engineering blueprint for grounding Large Language Models in private company data using hybrid search, strict citations, evaluation harnesses, and cost guardrails.",
    tags: ["AI / ML", "RAG", "LLMs", "Python"],
    sections: [
      {
        id: "why-naive-chatbots-fail",
        heading: "1. Why Naive Prompt Wrappers Fail in Production",
        paragraphs: [
          "Connecting a standard LLM API directly to a chat box takes an afternoon—and usually fails within the first week of real customer or employee use. Without grounding, models confidently fabricate pricing policies, invent outdated warranty terms, or leak context across user roles.",
          "Production enterprise AI demands Retrieval-Augmented Generation (RAG) architecture where the model acts strictly as a reasoning layer over verified, access-controlled snippets fetched from your company's actual documents and databases.",
        ],
      },
      {
        id: "hybrid-retrieval-chunking",
        heading: "2. Smarter Chunking & Hybrid Search Retrieval",
        paragraphs: [
          "Most RAG accuracy issues are actually retrieval issues. Dumping PDFs into fixed 500-character blocks splits tables, headings, and legal clauses right down the middle. Instead, we use structure-aware markdown chunking paired with metadata tags (department, effective date, document owner).",
          "Combining dense vector embeddings with BM25 keyword search—and passing top candidates through a lightweight reranker—dramatically boosts recall for exact SKU codes, policy numbers, and domain-specific acronyms.",
        ],
      },
      {
        id: "citations-and-refusals",
        heading: "3. Mandatory Citations & Graceful Refusals",
        paragraphs: [
          "Trustworthy AI assistants cite the exact source document and section behind every claim. Equally important is calibrating confidence thresholds so when the answer genuinely doesn't exist in your knowledge base, the system cleanly states so and offers a direct handoff to your human support team.",
        ],
      },
      {
        id: "evaluating-latency-and-cost",
        heading: "4. Continuous Evaluation & FinOps Token Control",
        paragraphs: [
          "Before deploying any LLM feature to customers, we run automated golden-dataset evaluations scoring faithfulness, answer relevance, and latency. Semantic caching and smart model routing (sending simple classification queries to fast lightweight models while reserving frontier models for complex synthesis) routinely cut monthly AI API bills by 50% or more.",
        ],
      },
    ],
  },
  {
    slug: "shopify-vs-custom-ecommerce-scaling-checklist",
    title: "Shopify vs. Custom E-Commerce: How to Choose the Right Stack to Scale",
    category: "E-commerce",
    date: "October 22, 2026",
    isoDate: "2026-10-22",
    readTime: "5 min read",
    author: {
      name: "Zainab Fatima",
      role: "Senior Frontend & UI/UX Engineer",
      avatar: "/images/team/zainab.jpg",
      initials: "ZF",
      bio: "Zainab leads UI/UX design systems and conversion-focused e-commerce storefront engineering at Digital Bhera.",
    },
    coverImage: "/images/sections/service-data-science.webp",
    fallbackGradient: "from-[#0B2A7A] via-[#2563EB] to-[#0A1A4A]",
    excerpt:
      "Deciding between Shopify OS 2.0, WooCommerce, Magento, and custom Next.js storefronts? Compare total cost of ownership, checkout speed, and customization freedom.",
    tags: ["Shopify", "E-commerce", "Headless", "Conversion"],
    sections: [
      {
        id: "when-shopify-wins",
        heading: "1. When Shopify Online Store 2.0 Is the Clear Winner",
        paragraphs: [
          "For fast-moving D2C brands in fashion, beauty, electronics, and home goods, Shopify eliminates server headaches completely. You get PCI-compliant checkout, built-in fraud analysis, global CDN speed, and a mature ecosystem for Klaviyo email flows and Meta CAPI ad tracking.",
          "Instead of installing 25 conflicting apps that slow mobile rendering, investing in a clean custom Liquid OS 2.0 theme gives you brand distinctiveness at 90+ mobile speed scores.",
        ],
      },
      {
        id: "when-custom-or-headless-makes-sense",
        heading: "2. When Custom Next.js or Laravel Marketplaces Make Sense",
        paragraphs: [
          "If your business model involves multi-vendor commission payouts, complex B2B contract pricing, custom product configurators, or deep real-time ERP inventory rules, forcing everything into standard templates creates costly workarounds.",
          "In those scenarios, a custom Laravel or Next.js + Node.js e-commerce platform—or a headless Shopify storefront—gives you complete architectural freedom and full ownership of your data pipelines.",
        ],
      },
      {
        id: "five-cro-essentials",
        heading: "3. Five Checkout Essentials Every Store Needs",
        paragraphs: [
          "Regardless of platform, five details drive the majority of conversion lift: sticky mobile Add-to-Cart buttons, transparent shipping & return expectations before checkout, slide-out cart upsells with progress bars, fast guest checkout, and localized payment methods (Stripe/Apple Pay globally alongside COD, JazzCash, and EasyPaisa locally).",
        ],
      },
    ],
  },
  {
    slug: "technical-seo-checklist-for-service-agencies-and-smbs",
    title: "The Complete Technical SEO & Local Growth Checklist for Service Businesses",
    category: "SEO & Growth",
    date: "October 09, 2026",
    isoDate: "2026-10-09",
    readTime: "6 min read",
    author: {
      name: "Dr. Suleman Qureshi",
      role: "Head of Data Science & AI Research",
      avatar: "/images/team/suleman.jpg",
      initials: "SQ",
      bio: "Dr. Suleman oversees analytical strategy, data-driven growth systems, and AI research initiatives at Digital Bhera.",
    },
    coverImage: "/images/sections/about-headquarters.webp",
    fallbackGradient: "from-[#0A1A4A] via-[#1E40AF] to-[#0B2A7A]",
    excerpt:
      "How dedicated service silos, structured JSON-LD schema, Core Web Vitals, and local authority signals help service companies rank consistently without burning ad budgets.",
    tags: ["Technical SEO", "JSON-LD", "Local SEO", "Analytics"],
    sections: [
      {
        id: "dedicated-service-silos",
        heading: "1. Replace Generic 'Services' Lists With Dedicated Landing Pages",
        paragraphs: [
          "One of the most common SEO mistakes service companies make is listing ten different offerings as short bullet points on a single page. Google struggles to rank one vague page for ten distinct commercial intents.",
          "Creating dedicated, deeply helpful URLs—such as /services/website-development, /services/shopify-website-development, and /services/ai-llm-application-development—lets each page target exact buyer queries with tailored FAQs, deliverables, and internal links.",
        ],
      },
      {
        id: "schema-and-crawlability",
        heading: "2. Clean Sitemaps, Robots Rules & JSON-LD Schema",
        paragraphs: [
          "Make search engines' job effortless. Maintain a clean XML sitemap listing every indexable route, serve an unobstructed robots.txt, use descriptive canonical tags, and inject valid JSON-LD structured data for Organization, LocalBusiness, Service, FAQPage, and BlogPosting.",
          "If you deploy a React Single-Page Application on Vercel, always include a clean SPA rewrite rule in vercel.json so direct hits and crawler visits to inner routes never encounter 404 responses.",
        ],
      },
      {
        id: "measuring-real-conversions",
        heading: "3. Measure Pipeline Conversions, Not Just Impressions",
        paragraphs: [
          "High rankings mean little without revenue attribution. Connect Google Search Console with GA4 event tracking for Quote Modal submissions, Appointment bookings, Call clicks, and WhatsApp taps—so your team doubles down on the exact service pages and articles generating real clients.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug) || null;
}

export function getRelatedBlogPosts(slug, limit = 3) {
  const current = getBlogPostBySlug(slug);
  if (!current) return BLOG_POSTS.slice(0, limit);
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.category === current.category && p.slug !== slug
  );
  const others = BLOG_POSTS.filter(
    (p) => p.category !== current.category && p.slug !== slug
  );
  return [...sameCategory, ...others].slice(0, limit);
}