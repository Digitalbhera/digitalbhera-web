import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../data/blog";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from "../data/portfolio";
import {
  COMMON_WORKFLOW,
  ENGAGEMENT_MODELS,
  INDUSTRIES_SERVED,
  SERVICE_CATEGORIES,
  SERVICES,
} from "../data/services";
import { sha256Hex } from "../utils/sanitize";

const STORAGE_KEY = "digitalbhera_cms_store_v1";
const AUTH_KEY = "digitalbhera_admin_auth_v1";
const PASS_HASH_KEY = "digitalbhera_admin_hash_v1";
const LOCK_KEY = "digitalbhera_admin_lock_v1";

const DEFAULT_ADMIN_EMAIL = "admin@digitalbhera.com";
const DEFAULT_ADMIN_PASS = "DigitalBhera@2026";
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_MS = 5 * 60 * 1000;

export const DEFAULT_NAV_MENUS = [
  { id: "nav-home", label: "Home", path: "/", type: "link", visible: true },
  { id: "nav-about", label: "About Us", path: "/about-us", type: "link", visible: true },
  { id: "nav-services", label: "Our Services", path: "/services", type: "mega", visible: true },
  { id: "nav-portfolio", label: "Portfolio", path: "/portfolio", type: "link", visible: true },
  { id: "nav-blog", label: "Blog", path: "/blog", type: "link", visible: true },
  { id: "nav-contact", label: "Contact Us", path: "/contact-us", type: "link", visible: true },
];

const DEFAULT_SCRIPTS = {
  headCode: "",
  footerCode: "",
  enabled: true,
};

export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizeProject(p) {
  let inferredType = p.projectType;
  if (!inferredType) {
    const text = `${p.title || ""} ${p.category || ""} ${p.industry || ""}`.toLowerCase();
    if (text.includes("android") || text.includes("mobile") || text.includes("app")) {
      inferredType = "android-app";
    } else if (text.includes("ai") || text.includes("finops") || text.includes("ml")) {
      inferredType = "ai-system";
    } else {
      inferredType = "website";
    }
  }
  return {
    ...p,
    projectType: inferredType,
    features: Array.isArray(p.features) ? p.features : [],
    gallery: Array.isArray(p.gallery) ? p.gallery : p.image ? [p.image] : [],
  };
}

function buildInitialState() {
  const normalizedPosts = BLOG_POSTS.map((post) => ({
    ...post,
    status: "published",
    contentHtml:
      post.contentHtml ||
      (post.sections || [])
        .map(
          (sec) =>
            `<h2 id="${sec.id}">${sec.heading}</h2>${sec.paragraphs
              .map((p) => `<p>${p}</p>`)
              .join("")}`
        )
        .join(""),
  }));

  return {
    posts: normalizedPosts,
    blogCategories: BLOG_CATEGORIES.filter((c) => c !== "All"),
    projects: PORTFOLIO_PROJECTS.map(normalizeProject),
    portfolioCategories: PORTFOLIO_CATEGORIES.filter((c) => c !== "All"),
    navMenus: DEFAULT_NAV_MENUS,
    serviceCategories: SERVICE_CATEGORIES,
    services: SERVICES,
    enquiries: [],
    scripts: DEFAULT_SCRIPTS,
  };
}

function mergeWithDefaults(partial = {}) {
  const fallback = buildInitialState();
  return {
    posts: Array.isArray(partial.posts) ? partial.posts : fallback.posts,
    blogCategories: Array.isArray(partial.blogCategories)
      ? partial.blogCategories
      : fallback.blogCategories,
    projects: Array.isArray(partial.projects)
      ? partial.projects.map(normalizeProject)
      : fallback.projects,
    portfolioCategories: Array.isArray(partial.portfolioCategories)
      ? partial.portfolioCategories
      : fallback.portfolioCategories,
    navMenus: Array.isArray(partial.navMenus) ? partial.navMenus : fallback.navMenus,
    serviceCategories: Array.isArray(partial.serviceCategories)
      ? partial.serviceCategories
      : fallback.serviceCategories,
    services: Array.isArray(partial.services) ? partial.services : fallback.services,
    enquiries: Array.isArray(partial.enquiries) ? partial.enquiries : [],
    scripts:
      partial.scripts && typeof partial.scripts === "object"
        ? { ...DEFAULT_SCRIPTS, ...partial.scripts }
        : DEFAULT_SCRIPTS,
  };
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildInitialState();
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return buildInitialState();
  }
}

function getLockState() {
  try {
    const raw = localStorage.getItem(LOCK_KEY);
    return raw ? JSON.parse(raw) : { attempts: 0, until: 0 };
  } catch {
    return { attempts: 0, until: 0 };
  }
}

async function fetchJsonSafe(url, options = {}) {
  try {
    const res = await fetch(url, { credentials: "include", ...options });
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("application/json")) return null;
    const data = await res.json();
    return { status: res.status, ok: res.ok, data };
  } catch {
    return null;
  }
}

const CmsContext = createContext(null);

export function CmsProvider({ children }) {
  const [cms, setCms] = useState(() => loadLocalState());
  const cmsRef = useRef(cms);
  const [storageMode, setStorageMode] = useState("local"); // 'cloud' | 'local'
  const storageModeRef = useRef("local");
  const [syncStatus, setSyncStatus] = useState("idle"); // 'idle' | 'saving' | 'saved' | 'error'
  const [isAdminAuth, setIsAdminAuth] = useState(
    () =>
      sessionStorage.getItem(AUTH_KEY) === "true" ||
      localStorage.getItem(AUTH_KEY) === "true"
  );

  // Keep refs & localStorage cache in sync
  const commitState = (nextState, cloudCollectionsToSync = null) => {
    cmsRef.current = nextState;
    setCms(nextState);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch {
      // Ignore quota errors on local cache
    }

    if (cloudCollectionsToSync && storageModeRef.current === "cloud") {
      syncCollectionsToCloud(cloudCollectionsToSync);
    }
  };

  const syncCollectionsToCloud = async (collections) => {
    setSyncStatus("saving");
    const result = await fetchJsonSafe("/api/cms", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ collections }),
    });
    if (result && result.ok && result.data?.ok) {
      setSyncStatus("saved");
      setTimeout(() => setSyncStatus("idle"), 2500);
      return true;
    }
    setSyncStatus("error");
    return false;
  };

  const loadEnquiriesFromCloud = async () => {
    const res = await fetchJsonSafe("/api/enquiries");
    if (res && res.ok && res.data?.ok && Array.isArray(res.data.enquiries)) {
      const next = { ...cmsRef.current, enquiries: res.data.enquiries };
      cmsRef.current = next;
      setCms(next);
    }
  };

  const refreshFromCloud = async () => {
    const res = await fetchJsonSafe("/api/cms");
    if (!res || !res.ok || !res.data?.ok) {
      storageModeRef.current = "local";
      setStorageMode("local");
      return false;
    }

    storageModeRef.current = "cloud";
    setStorageMode("cloud");

    const isCloudAdmin = Boolean(res.data.isAdmin);
    setIsAdminAuth(isCloudAdmin);
    if (!isCloudAdmin) {
      sessionStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(AUTH_KEY);
    }

    const remoteData = res.data.data || {};
    const hasRemoteKeys = Object.keys(remoteData).length > 0;
    if (hasRemoteKeys) {
      const merged = mergeWithDefaults({
        ...remoteData,
        enquiries: cmsRef.current.enquiries,
      });
      cmsRef.current = merged;
      setCms(merged);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      } catch {
        // Ignore cache error
      }
    }

    if (isCloudAdmin) {
      await loadEnquiriesFromCloud();
    }
    return true;
  };

  useEffect(() => {
    refreshFromCloud();
  }, []);

  // ---------- AUTH (CLOUDFLARE HTTPONLY COOKIE + LOCAL DEV FALLBACK) ----------
  const loginAdmin = async (email, password) => {
    const remoteRes = await fetchJsonSafe("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    // Cloudflare Functions are active
    if (remoteRes) {
      storageModeRef.current = "cloud";
      setStorageMode("cloud");
      if (remoteRes.ok && remoteRes.data?.ok) {
        setIsAdminAuth(true);
        await refreshFromCloud();
        return { ok: true, message: remoteRes.data.message || "Signed in!" };
      }
      return {
        ok: false,
        message: remoteRes.data?.message || "Invalid email or password.",
      };
    }

    // Local `npm run dev` fallback
    const lock = getLockState();
    const now = Date.now();
    if (lock.until && now < lock.until) {
      const minsLeft = Math.ceil((lock.until - now) / 60000);
      return {
        ok: false,
        message: `Too many failed attempts. Login locked for ${minsLeft} minute(s).`,
      };
    }

    const emailMatch = email.trim().toLowerCase() === DEFAULT_ADMIN_EMAIL;
    const storedHash = localStorage.getItem(PASS_HASH_KEY);
    const expectedHash = storedHash || (await sha256Hex(DEFAULT_ADMIN_PASS));
    const inputHash = await sha256Hex(password || "");

    if (emailMatch && inputHash === expectedHash) {
      localStorage.removeItem(LOCK_KEY);
      sessionStorage.setItem(AUTH_KEY, "true");
      localStorage.setItem(AUTH_KEY, "true");
      setIsAdminAuth(true);
      return { ok: true, message: "Signed in (Local Dev Mode)." };
    }

    const nextAttempts = (lock.attempts || 0) + 1;
    if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
      localStorage.setItem(
        LOCK_KEY,
        JSON.stringify({ attempts: 0, until: now + LOCKOUT_MS })
      );
      return {
        ok: false,
        message: "Too many failed attempts. Locked for 5 minutes.",
      };
    }

    localStorage.setItem(
      LOCK_KEY,
      JSON.stringify({ attempts: nextAttempts, until: 0 })
    );
    return {
      ok: false,
      message: `Invalid email or password (${
        MAX_FAILED_ATTEMPTS - nextAttempts
      } attempts left).`,
    };
  };

  const updateAdminPassword = async (currentPassword, newPassword) => {
    if (storageModeRef.current === "cloud") {
      const remoteRes = await fetchJsonSafe("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "change-password",
          currentPassword,
          newPassword,
        }),
      });
      if (remoteRes) {
        return {
          ok: Boolean(remoteRes.ok && remoteRes.data?.ok),
          message:
            remoteRes.data?.message || "Could not update password on server.",
        };
      }
    }

    const storedHash = localStorage.getItem(PASS_HASH_KEY);
    const expectedHash = storedHash || (await sha256Hex(DEFAULT_ADMIN_PASS));
    const currentHash = await sha256Hex(currentPassword || "");
    if (currentHash !== expectedHash) {
      return { ok: false, message: "Current password is incorrect." };
    }
    if (!newPassword || newPassword.length < 8) {
      return {
        ok: false,
        message: "New password must be at least 8 characters.",
      };
    }
    const newHash = await sha256Hex(newPassword);
    localStorage.setItem(PASS_HASH_KEY, newHash);
    return { ok: true, message: "Admin password updated (SHA-256)!" };
  };

  const logoutAdmin = async () => {
    if (storageModeRef.current === "cloud") {
      await fetchJsonSafe("/api/auth", { method: "DELETE" });
    }
    sessionStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(AUTH_KEY);
    setIsAdminAuth(false);
  };

  // ---------- HEADER & FOOTER SCRIPTS ----------
  const saveScripts = (nextScripts) => {
    const prev = cmsRef.current;
    const updated = { ...DEFAULT_SCRIPTS, ...prev.scripts, ...nextScripts };
    commitState({ ...prev, scripts: updated }, { scripts: updated });
  };

  // ---------- BLOG POSTS CRUD ----------
  const savePost = (postData, existingSlug = null) => {
    const prev = cmsRef.current;
    const finalSlug =
      slugify(postData.slug || postData.title) || `post-${Date.now()}`;
    const formattedDate =
      postData.date ||
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
      });
    const isoDate = postData.isoDate || new Date().toISOString().split("T")[0];

    const record = {
      ...postData,
      slug: finalSlug,
      date: formattedDate,
      isoDate,
      status: postData.status || "published",
      readTime: postData.readTime || "5 min read",
      tags: Array.isArray(postData.tags) ? postData.tags : [],
      fallbackGradient:
        postData.fallbackGradient || "from-[#0A1A4A] via-[#1D4ED8] to-[#0B2A7A]",
      author: postData.author || {
        name: "Digital Bhera Editorial",
        role: "Engineering & Growth Team",
        avatar: "",
        initials: "DB",
        bio: "Official engineering and digital strategy articles from the Digital Bhera studio.",
      },
    };

    const targetKey = existingSlug || finalSlug;
    const exists = prev.posts.some((p) => p.slug === targetKey);
    const nextPosts = exists
      ? prev.posts.map((p) => (p.slug === targetKey ? record : p))
      : [record, ...prev.posts];
    const nextCats =
      record.category && !prev.blogCategories.includes(record.category)
        ? [...prev.blogCategories, record.category]
        : prev.blogCategories;

    commitState(
      { ...prev, posts: nextPosts, blogCategories: nextCats },
      { posts: nextPosts, blogCategories: nextCats }
    );
    return finalSlug;
  };

  const deletePost = (slug) => {
    const prev = cmsRef.current;
    const nextPosts = prev.posts.filter((p) => p.slug !== slug);
    commitState({ ...prev, posts: nextPosts }, { posts: nextPosts });
  };

  const addBlogCategory = (name) => {
    const clean = name.trim();
    if (!clean) return;
    const prev = cmsRef.current;
    if (prev.blogCategories.includes(clean)) return;
    const nextCats = [...prev.blogCategories, clean];
    commitState({ ...prev, blogCategories: nextCats }, { blogCategories: nextCats });
  };

  // ---------- PORTFOLIO CRUD ----------
  const saveProject = (projectData, existingId = null) => {
    const prev = cmsRef.current;
    const finalId =
      existingId ||
      slugify(projectData.id || projectData.title) ||
      `proj-${Date.now()}`;
    const record = normalizeProject({
      ...projectData,
      id: finalId,
      badgeColor:
        projectData.badgeColor ||
        "bg-sky-500/20 text-sky-300 border-sky-400/30",
      fallbackGradient:
        projectData.fallbackGradient ||
        "from-[#0B2A7A] via-[#1D4ED8] to-[#0F172A]",
      techStack: Array.isArray(projectData.techStack) ? projectData.techStack : [],
      results: Array.isArray(projectData.results) ? projectData.results : [],
      features: Array.isArray(projectData.features) ? projectData.features : [],
      gallery:
        Array.isArray(projectData.gallery) && projectData.gallery.length > 0
          ? projectData.gallery
          : projectData.image
          ? [projectData.image]
          : [],
    });

    const exists = prev.projects.some((p) => p.id === finalId);
    const nextProjects = exists
      ? prev.projects.map((p) => (p.id === finalId ? record : p))
      : [record, ...prev.projects];
    const nextCats =
      record.category && !prev.portfolioCategories.includes(record.category)
        ? [...prev.portfolioCategories, record.category]
        : prev.portfolioCategories;

    commitState(
      { ...prev, projects: nextProjects, portfolioCategories: nextCats },
      { projects: nextProjects, portfolioCategories: nextCats }
    );
  };

  const deleteProject = (id) => {
    const prev = cmsRef.current;
    const nextProjects = prev.projects.filter((p) => p.id !== id);
    commitState({ ...prev, projects: nextProjects }, { projects: nextProjects });
  };

  // ---------- MENUS & SUB-MENUS CRUD ----------
  const saveNavMenuItem = (itemData, existingId = null) => {
    const prev = cmsRef.current;
    const id = existingId || `nav-${Date.now()}`;
    const record = {
      id,
      label: itemData.label.trim(),
      path: itemData.path.trim() || "/",
      type: itemData.type || "link",
      visible: itemData.visible !== false,
    };
    const exists = prev.navMenus.some((m) => m.id === id);
    const nextMenus = exists
      ? prev.navMenus.map((m) => (m.id === id ? record : m))
      : [...prev.navMenus, record];
    commitState({ ...prev, navMenus: nextMenus }, { navMenus: nextMenus });
  };

  const deleteNavMenuItem = (id) => {
    const prev = cmsRef.current;
    const nextMenus = prev.navMenus.filter((m) => m.id !== id);
    commitState({ ...prev, navMenus: nextMenus }, { navMenus: nextMenus });
  };

  const moveNavMenuItem = (index, direction) => {
    const prev = cmsRef.current;
    const nextMenus = [...prev.navMenus];
    const target = index + direction;
    if (target < 0 || target >= nextMenus.length) return;
    [nextMenus[index], nextMenus[target]] = [nextMenus[target], nextMenus[index]];
    commitState({ ...prev, navMenus: nextMenus }, { navMenus: nextMenus });
  };

  const saveServiceCategory = (catData, existingId = null) => {
    const prev = cmsRef.current;
    const id =
      existingId ||
      slugify(catData.label || catData.name) ||
      `cat-${Date.now()}`;
    const label = (catData.label || catData.name || "").trim();
    const record = {
      id,
      name: label.toUpperCase(),
      label,
      description: catData.description || "",
      accent: catData.accent || "text-royal",
    };
    const exists = prev.serviceCategories.some((c) => c.id === id);
    const nextCats = exists
      ? prev.serviceCategories.map((c) => (c.id === id ? record : c))
      : [...prev.serviceCategories, record];
    commitState(
      { ...prev, serviceCategories: nextCats },
      { serviceCategories: nextCats }
    );
  };

  const deleteServiceCategory = (id) => {
    const prev = cmsRef.current;
    const nextCats = prev.serviceCategories.filter((c) => c.id !== id);
    const nextServices = prev.services.filter((s) => s.categoryId !== id);
    commitState(
      { ...prev, serviceCategories: nextCats, services: nextServices },
      { serviceCategories: nextCats, services: nextServices }
    );
  };

  const saveServiceItem = (srvData, existingSlug = null) => {
    const prev = cmsRef.current;
    const slug =
      slugify(srvData.slug || srvData.title) || `service-${Date.now()}`;
    const cat = prev.serviceCategories.find((c) => c.id === srvData.categoryId);
    const record = {
      slug,
      title: srvData.title.trim(),
      categoryId: srvData.categoryId,
      categoryName: cat ? cat.name : "SERVICES",
      categoryLabel: cat ? cat.label : "Services",
      icon: srvData.icon || "Globe",
      shortDesc:
        srvData.shortDesc ||
        `Professional ${srvData.title} tailored to grow your business.`,
      heroPitch:
        srvData.heroPitch ||
        srvData.shortDesc ||
        `Custom ${srvData.title} engineered by Digital Bhera.`,
      highlights:
        Array.isArray(srvData.highlights) && srvData.highlights.length > 0
          ? srvData.highlights
          : ["Custom Architecture", "SEO & Speed Ready", "24/7 Support"],
      intro:
        srvData.intro ||
        srvData.shortDesc ||
        `Digital Bhera delivers reliable, scalable ${srvData.title} solutions.`,
      offerings:
        Array.isArray(srvData.offerings) && srvData.offerings.length > 0
          ? srvData.offerings
          : [
              {
                title: "Strategy & Planning",
                desc: "Tailored technical roadmap aligned with your exact goals.",
              },
              {
                title: "Custom Implementation",
                desc: "Clean, scalable engineering with modern best practices.",
              },
            ],
      technologies:
        Array.isArray(srvData.technologies) && srvData.technologies.length > 0
          ? srvData.technologies
          : ["React", "Node.js", "Tailwind CSS", "Cloud DevOps"],
      faqs:
        Array.isArray(srvData.faqs) && srvData.faqs.length > 0
          ? srvData.faqs
          : [
              {
                question: `How do we get started with ${srvData.title}?`,
                answer:
                  "Request a free quote or book a quick discovery call and our team will prepare a milestone roadmap within 24 hours.",
              },
            ],
      workflow: COMMON_WORKFLOW,
      engagementModels: ENGAGEMENT_MODELS,
      industries: INDUSTRIES_SERVED,
    };

    const targetKey = existingSlug || slug;
    const exists = prev.services.some((s) => s.slug === targetKey);
    const nextServices = exists
      ? prev.services.map((s) => (s.slug === targetKey ? record : s))
      : [...prev.services, record];

    commitState({ ...prev, services: nextServices }, { services: nextServices });
  };

  const deleteServiceItem = (slug) => {
    const prev = cmsRef.current;
    const nextServices = prev.services.filter((s) => s.slug !== slug);
    commitState({ ...prev, services: nextServices }, { services: nextServices });
  };

  // ---------- ENQUIRIES (PUBLIC POST -> D1, ADMIN READ/DELETE) ----------
  const addEnquiry = async (entry) => {
    const fallbackRecord = {
      id: `enq-${Date.now()}`,
      receivedAt: new Date().toLocaleString(),
      ...entry,
    };

    if (storageModeRef.current === "cloud") {
      const res = await fetchJsonSafe("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (res && res.ok && res.data?.enquiry) {
        const next = {
          ...cmsRef.current,
          enquiries: [res.data.enquiry, ...cmsRef.current.enquiries],
        };
        cmsRef.current = next;
        setCms(next);
        return;
      }
    }

    const prev = cmsRef.current;
    commitState({ ...prev, enquiries: [fallbackRecord, ...prev.enquiries] });
  };

  const deleteEnquiry = async (id) => {
    if (storageModeRef.current === "cloud") {
      await fetchJsonSafe(`/api/enquiries?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    }
    const prev = cmsRef.current;
    const next = {
      ...prev,
      enquiries: prev.enquiries.filter((e) => e.id !== id),
    };
    cmsRef.current = next;
    setCms(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore cache error
    }
  };

  // ---------- FULL SYNC / BACKUP / RESET ----------
  const seedCloudDatabase = async () => {
    const cur = cmsRef.current;
    return syncCollectionsToCloud({
      posts: cur.posts,
      blogCategories: cur.blogCategories,
      projects: cur.projects,
      portfolioCategories: cur.portfolioCategories,
      navMenus: cur.navMenus,
      serviceCategories: cur.serviceCategories,
      services: cur.services,
      scripts: cur.scripts,
    });
  };

  const exportCmsJson = () => JSON.stringify(cmsRef.current, null, 2);

  const importCmsJson = (jsonString) => {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Invalid CMS JSON format.");
    }
    const next = mergeWithDefaults({ ...cmsRef.current, ...parsed });
    commitState(next, {
      posts: next.posts,
      blogCategories: next.blogCategories,
      projects: next.projects,
      portfolioCategories: next.portfolioCategories,
      navMenus: next.navMenus,
      serviceCategories: next.serviceCategories,
      services: next.services,
      scripts: next.scripts,
    });
  };

  const resetCmsDefaults = () => {
    const fresh = buildInitialState();
    commitState(fresh, {
      posts: fresh.posts,
      blogCategories: fresh.blogCategories,
      projects: fresh.projects,
      portfolioCategories: fresh.portfolioCategories,
      navMenus: fresh.navMenus,
      serviceCategories: fresh.serviceCategories,
      services: fresh.services,
      scripts: fresh.scripts,
    });
  };

  const publishedPosts = cms.posts.filter((p) => p.status !== "draft");

  return (
    <CmsContext.Provider
      value={{
        cms,
        publishedPosts,
        storageMode,
        syncStatus,
        isAdminAuth,
        loginAdmin,
        updateAdminPassword,
        logoutAdmin,
        refreshFromCloud,
        seedCloudDatabase,
        saveScripts,
        savePost,
        deletePost,
        addBlogCategory,
        saveProject,
        deleteProject,
        saveNavMenuItem,
        deleteNavMenuItem,
        moveNavMenuItem,
        saveServiceCategory,
        deleteServiceCategory,
        saveServiceItem,
        deleteServiceItem,
        addEnquiry,
        deleteEnquiry,
        exportCmsJson,
        importCmsJson,
        resetCmsDefaults,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms must be used inside <CmsProvider>");
  }
  return ctx;
}