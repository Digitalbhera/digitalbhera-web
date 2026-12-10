import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Menu as MenuIcon,
  Inbox,
  Settings,
  FileCode2,
  Plus,
  Eye,
  LogOut,
  ExternalLink,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Code,
  Link2,
  Image as ImageIcon,
  Heading2,
  Heading3,
  AlignLeft,
  AlignCenter,
  Upload,
  Save,
  CheckCircle2,
  Search,
  ArrowUp,
  ArrowDown,
  Download,
  RotateCcw,
  Lock,
  MessageCircle,
  X,
  KeyRound,
  ShieldCheck,
  Cloud,
  CloudOff,
  Loader2,
  RefreshCw,
} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import SeoHead from "../components/SeoHead";
import { slugify, useCms } from "../context/CmsContext";
import { uploadImageToCloud } from "../utils/imageUpload";
import { COMPANY, getWhatsAppUrl } from "../data/company";

const EMPTY_POST = {
  title: "",
  slug: "",
  category: "Web Development",
  status: "published",
  readTime: "5 min read",
  coverImage: "",
  excerpt: "",
  contentHtml: "<p>Start writing your article here...</p>",
  tags: [],
  metaTitle: "",
  metaDescription: "",
  author: {
    name: "Ali Raza",
    role: "AI / ML Engineer",
    avatar: "/images/team/ali-raza.jpg",
    initials: "AR",
    bio: "Engineering and digital strategy insights from Digital Bhera.",
  },
};

const EMPTY_PROJECT = {
  id: "",
  projectType: "website",
  title: "",
  domain: "",
  liveUrl: "https://digitalbhera.com",
  playStoreUrl: "",
  category: "E-commerce",
  industry: "",
  shortDesc: "",
  image: "",
  galleryText: "",
  techStackText: "React, Node.js, Tailwind CSS",
  featuresText: "",
  featured: true,
  client: "",
  timeline: "6 Weeks",
  challenge: "",
  solution: "",
  resultsText: "",
};

const EMPTY_SERVICE = {
  title: "",
  slug: "",
  categoryId: "web-development",
  shortDesc: "",
  heroPitch: "",
  highlightsText: "Custom Architecture, SEO & Speed Ready, 24/7 Support",
  technologiesText: "React, Next.js, Tailwind CSS, Node.js",
};

const TYPE_BADGE_MAP = {
  website: { label: "Website", cls: "bg-blue-100 text-[#1666BA]" },
  "android-app": { label: "Android App", cls: "bg-emerald-100 text-emerald-800" },
  "ai-system": { label: "AI System", cls: "bg-amber-100 text-amber-800" },
  "web-app": { label: "Web App", cls: "bg-indigo-100 text-indigo-800" },
};

const SCRIPT_PRESETS = [
  {
    label: "+ Google AdSense",
    code: `<!-- Google AdSense -->\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>`,
  },
  {
    label: "+ Google Analytics (GA4)",
    code: `<!-- Google Analytics 4 -->\n<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag('js', new Date());\n  gtag('config', 'G-XXXXXXXXXX');\n</script>`,
  },
  {
    label: "+ Search Console Meta",
    code: `<!-- Google Search Console Verification -->\n<meta name="google-site-verification" content="PASTE_YOUR_CODE_HERE" />`,
  },
  {
    label: "+ Meta Pixel",
    code: `<!-- Meta Pixel Code -->\n<script>\n  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');\n  fbq('init', 'YOUR_PIXEL_ID');\n  fbq('track', 'PageView');\n</script>`,
  },
];

export default function AdminPage() {
  const {
    cms,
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
    deleteEnquiry,
    exportCmsJson,
    importCmsJson,
    resetCmsDefaults,
  } = useCms();

  const [loginForm, setLoginForm] = useState({
    email: "admin@digitalbhera.com",
    password: "",
  });
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [toast, setToast] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState(""); // 'editor' | 'featured' | 'project-cover' | 'project-gallery'
  const [seedingCloud, setSeedingCloud] = useState(false);

  // Posts state
  const [postView, setPostView] = useState("list");
  const [postFilter, setPostFilter] = useState("all");
  const [postSearch, setPostSearch] = useState("");
  const [editingSlug, setEditingSlug] = useState(null);
  const [postDraft, setPostDraft] = useState(EMPTY_POST);
  const [editorMode, setEditorMode] = useState("visual");
  const [tagInput, setTagInput] = useState("");
  const [newCatName, setNewCatName] = useState("");
  const [showNewCat, setShowNewCat] = useState(false);
  const [quickDraft, setQuickDraft] = useState({ title: "", content: "" });
  const visualEditorRef = useRef(null);
  const mediaInputRef = useRef(null);
  const featuredInputRef = useRef(null);

  // Portfolio state
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [showProjectForm, setShowProjectForm] = useState(false);

  // Menus state
  const [menuSubTab, setMenuSubTab] = useState("top-menu");
  const [navForm, setNavForm] = useState({
    id: null,
    label: "",
    path: "",
    type: "link",
    visible: true,
  });
  const [catForm, setCatForm] = useState({ id: null, label: "", description: "" });
  const [serviceFilterCat, setServiceFilterCat] = useState("all");
  const [editingServiceSlug, setEditingServiceSlug] = useState(null);
  const [serviceForm, setServiceForm] = useState(EMPTY_SERVICE);

  // Scripts state
  const [scriptDraft, setScriptDraft] = useState({
    headCode: cms.scripts?.headCode || "",
    footerCode: cms.scripts?.footerCode || "",
    enabled: cms.scripts?.enabled !== false,
  });

  // Security & Backup state
  const [importText, setImportText] = useState("");
  const [passForm, setPassForm] = useState({ current: "", next: "", confirm: "" });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  useEffect(() => {
    setScriptDraft({
      headCode: cms.scripts?.headCode || "",
      footerCode: cms.scripts?.footerCode || "",
      enabled: cms.scripts?.enabled !== false,
    });
  }, [cms.scripts]);

  useEffect(() => {
    if (
      postView === "editor" &&
      editorMode === "visual" &&
      visualEditorRef.current
    ) {
      visualEditorRef.current.innerHTML = postDraft.contentHtml || "";
    }
  }, [postView, editorMode, editingSlug]);

  // ---------- LOGIN SCREEN ----------
  if (!isAdminAuth) {
    const handleLogin = async (e) => {
      e.preventDefault();
      setLoggingIn(true);
      const res = await loginAdmin(loginForm.email, loginForm.password);
      setLoggingIn(false);
      setLoginError(res.ok ? "" : res.message);
    };

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F0F0F1] px-4 py-10">
        <SeoHead title="Admin Login" path="/admin" />
        <div className="w-full max-w-sm">
          <div className="mb-6 flex justify-center">
            <Link to="/">
              <BrandLogo variant="dark" />
            </Link>
          </div>

          <form
            onSubmit={handleLogin}
            className="rounded-lg border border-[#C3C4C7] bg-white p-7 shadow-sm"
          >
            <div className="mb-5 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-bold text-[#1D2327]">
                <Lock className="h-4 w-4 text-[#2271B1]" />
                Digital Bhera Admin
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  storageMode === "cloud"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {storageMode === "cloud" ? "Cloudflare D1" : "Local Mode"}
              </span>
            </div>

            {loginError && (
              <div className="mb-4 border-l-4 border-[#D63638] bg-[#FCF0F1] px-3 py-2 text-xs font-medium text-[#8A2424]">
                {loginError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1D2327]">
                  Admin Email Address
                </label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, email: e.target.value })
                  }
                  required
                  className="w-full rounded border border-[#8C8F94] px-3 py-2 text-sm text-[#1D2327] outline-none focus:border-[#2271B1] focus:ring-1 focus:ring-[#2271B1]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#1D2327]">
                  Password
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                  placeholder="Enter admin password"
                  required
                  className="w-full rounded border border-[#8C8F94] px-3 py-2 text-sm text-[#1D2327] outline-none focus:border-[#2271B1] focus:ring-1 focus:ring-[#2271B1]"
                />
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full rounded bg-[#2271B1] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#135E96] disabled:opacity-60"
              >
                {loggingIn ? "Verifying..." : "Log In"}
              </button>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
              Protected with SHA-256 hashing, HttpOnly session cookies, and
              server-side 5-attempt brute-force lockout.
            </p>
          </form>

          <p className="mt-4 text-center text-xs text-slate-600">
            <Link to="/" className="hover:text-[#2271B1]">
              ← Go to Digital Bhera Website
            </Link>
          </p>
        </div>
      </div>
    );
  }

  // ---------- POST EDITOR HELPERS ----------
  const openNewPostEditor = () => {
    setEditingSlug(null);
    setPostDraft({
      ...EMPTY_POST,
      category: cms.blogCategories[0] || "Web Development",
    });
    setEditorMode("visual");
    setActiveTab("posts");
    setPostView("editor");
  };

  const openEditPostEditor = (post) => {
    setEditingSlug(post.slug);
    setPostDraft({
      ...EMPTY_POST,
      ...post,
      contentHtml:
        post.contentHtml ||
        (post.sections || [])
          .map(
            (s) =>
              `<h2>${s.heading}</h2>${s.paragraphs
                .map((p) => `<p>${p}</p>`)
                .join("")}`
          )
          .join(""),
    });
    setEditorMode("visual");
    setActiveTab("posts");
    setPostView("editor");
  };

  const execFormat = (cmd, value = null) => {
    if (editorMode !== "visual") return;
    visualEditorRef.current?.focus();
    document.execCommand(cmd, false, value);
    if (visualEditorRef.current) {
      setPostDraft((prev) => ({
        ...prev,
        contentHtml: visualEditorRef.current.innerHTML,
      }));
    }
  };

  const handleInsertLink = () => {
    const url = window.prompt("Enter link URL (https://...):", "https://");
    if (url) execFormat("createLink", url);
  };

  const handleInsertImageUrl = () => {
    const url = window.prompt("Paste Image URL (https://... or /images/...):");
    if (url) execFormat("insertImage", url);
  };

  // Cloudflare R2 WebP Upload: Inside Blog Article Body
  const handleUploadMediaToEditor = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadingSlot("editor");
    try {
      const { url, mode } = await uploadImageToCloud(file, "blog");
      const safeAlt = (file.name || "blog image").replace(/"/g, "");
      if (editorMode === "visual") {
        execFormat(
          "insertHTML",
          `<figure><img src="${url}" alt="${safeAlt}" loading="lazy" /></figure><p><br/></p>`
        );
      } else {
        setPostDraft((prev) => ({
          ...prev,
          contentHtml: `${prev.contentHtml}\n<img src="${url}" alt="${safeAlt}" loading="lazy" />`,
        }));
      }
      showToast(
        mode === "r2"
          ? "Image compressed to WebP & uploaded to Cloudflare R2!"
          : "Image compressed locally (will upload to R2 on Cloudflare Pages)."
      );
    } catch (err) {
      showToast(err?.message || "Image upload failed.");
    } finally {
      setUploadingSlot("");
    }
  };

  // Cloudflare R2 WebP Upload: Blog Featured Image
  const handleFeaturedImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadingSlot("featured");
    try {
      const { url, mode } = await uploadImageToCloud(file, "blog");
      setPostDraft((prev) => ({ ...prev, coverImage: url }));
      showToast(
        mode === "r2"
          ? "Featured image uploaded to Cloudflare R2!"
          : "Featured image compressed locally."
      );
    } catch (err) {
      showToast(err?.message || "Featured image upload failed.");
    } finally {
      setUploadingSlot("");
    }
  };

  const handleSavePost = (targetStatus) => {
    if (!postDraft.title.trim()) {
      showToast("Please enter a post title before saving.");
      return;
    }
    const latestHtml =
      editorMode === "visual" && visualEditorRef.current
        ? visualEditorRef.current.innerHTML
        : postDraft.contentHtml;

    const plainText = latestHtml
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    const autoExcerpt =
      postDraft.excerpt.trim() ||
      (plainText.length > 165 ? `${plainText.slice(0, 165)}...` : plainText);
    const wordCount = plainText ? plainText.split(" ").length : 100;
    const calcReadTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

    const savedSlug = savePost(
      {
        ...postDraft,
        status: targetStatus || postDraft.status,
        slug: postDraft.slug.trim() || slugify(postDraft.title),
        contentHtml: latestHtml,
        excerpt: autoExcerpt,
        readTime: postDraft.readTime || calcReadTime,
      },
      editingSlug
    );

    setEditingSlug(savedSlug);
    setPostDraft((prev) => ({
      ...prev,
      slug: savedSlug,
      status: targetStatus || prev.status,
      contentHtml: latestHtml,
      excerpt: autoExcerpt,
    }));
    showToast(
      targetStatus === "draft"
        ? "Post saved as Draft."
        : storageMode === "cloud"
        ? "Post published live to Cloudflare D1!"
        : "Post published locally."
    );
  };

  const addTagsFromInput = () => {
    const items = tagInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (!items.length) return;
    setPostDraft((prev) => ({
      ...prev,
      tags: Array.from(new Set([...(prev.tags || []), ...items])),
    }));
    setTagInput("");
  };

  // ---------- PORTFOLIO HELPERS ----------
  const openNewProject = () => {
    setEditingProjectId(null);
    setProjectForm(EMPTY_PROJECT);
    setShowProjectForm(true);
  };

  const openEditProject = (proj) => {
    setEditingProjectId(proj.id);
    const extraGallery = (proj.gallery || []).filter((img) => img !== proj.image);
    setProjectForm({
      ...EMPTY_PROJECT,
      ...proj,
      galleryText: extraGallery.join("\n"),
      techStackText: (proj.techStack || []).join(", "),
      featuresText: (proj.features || []).join("\n"),
      resultsText: (proj.results || []).join("\n"),
    });
    setShowProjectForm(true);
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;

    const extraGallery = (projectForm.galleryText || "")
      .split("\n")
      .map((u) => u.trim())
      .filter(Boolean);
    const fullGallery = Array.from(
      new Set([projectForm.image?.trim(), ...extraGallery].filter(Boolean))
    );

    saveProject(
      {
        ...projectForm,
        gallery: fullGallery,
        techStack: projectForm.techStackText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        features: projectForm.featuresText
          .split("\n")
          .map((f) => f.trim())
          .filter(Boolean),
        results: projectForm.resultsText
          .split("\n")
          .map((r) => r.trim())
          .filter(Boolean),
      },
      editingProjectId
    );
    setShowProjectForm(false);
    showToast("Portfolio project saved live!");
  };

  // Cloudflare R2 WebP Upload: Portfolio Cover
  const handleProjectImageUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadingSlot("project-cover");
    try {
      const { url, mode } = await uploadImageToCloud(file, "portfolio");
      setProjectForm((prev) => ({ ...prev, image: url }));
      showToast(
        mode === "r2"
          ? "Portfolio cover uploaded to Cloudflare R2!"
          : "Cover compressed locally."
      );
    } catch (err) {
      showToast(err?.message || "Cover upload failed.");
    } finally {
      setUploadingSlot("");
    }
  };

  // Cloudflare R2 WebP Upload: Extra App Screenshots
  const handleExtraScreenshotUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setUploadingSlot("project-gallery");
    try {
      const { url, mode } = await uploadImageToCloud(file, "portfolio");
      setProjectForm((prev) => ({
        ...prev,
        galleryText: prev.galleryText ? `${prev.galleryText}\n${url}` : url,
      }));
      showToast(
        mode === "r2"
          ? "Screenshot uploaded to Cloudflare R2!"
          : "Screenshot compressed locally."
      );
    } catch (err) {
      showToast(err?.message || "Screenshot upload failed.");
    } finally {
      setUploadingSlot("");
    }
  };

  const handleSeedCloud = async () => {
    setSeedingCloud(true);
    const ok = await seedCloudDatabase();
    setSeedingCloud(false);
    showToast(
      ok
        ? "All posts, portfolio items, menus & scripts synced to Cloudflare D1!"
        : "Cloud sync failed. Confirm you are deployed on Cloudflare Pages with D1 bound."
    );
  };

  const filteredPosts = cms.posts.filter((p) => {
    const statusOk =
      postFilter === "all" ||
      (postFilter === "published" && p.status !== "draft") ||
      (postFilter === "draft" && p.status === "draft");
    const q = postSearch.trim().toLowerCase();
    const searchOk =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q);
    return statusOk && searchOk;
  });

  const publishedCount = cms.posts.filter((p) => p.status !== "draft").length;
  const draftCount = cms.posts.filter((p) => p.status === "draft").length;
  const filteredServices =
    serviceFilterCat === "all"
      ? cms.services
      : cms.services.filter((s) => s.categoryId === serviceFilterCat);

  const wpSidebarItems = [
    { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
    { id: "posts", label: "Posts", Icon: FileText, badge: cms.posts.length },
    { id: "portfolio", label: "Portfolio", Icon: Briefcase, badge: cms.projects.length },
    { id: "menus", label: "Menus & Sub-Menus", Icon: MenuIcon },
    { id: "scripts", label: "Header & Footer Code", Icon: FileCode2 },
    { id: "enquiries", label: "Enquiries", Icon: Inbox, badge: cms.enquiries.length },
    { id: "settings", label: "Security & Backup", Icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F0F0F1] font-sans text-[#1D2327]">
      <SeoHead title="Admin Portal — Digital Bhera CMS" path="/admin" />

      {/* Top WordPress-Style Admin Bar */}
      <header className="sticky top-0 z-40 flex h-10 items-center justify-between bg-[#1D2327] px-3 text-xs text-[#F0F0F1] shadow">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileNavOpen((p) => !p)}
            className="rounded p-1 hover:bg-[#2C3338] lg:hidden"
            aria-label="Toggle admin menu"
          >
            <MenuIcon className="h-4 w-4" />
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#72AEE6]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#2271B1] text-[10px] font-extrabold">
              B
            </span>
            <span>Digital Bhera</span>
            <ExternalLink className="h-3 w-3 opacity-75" />
          </Link>

          <button
            type="button"
            onClick={openNewPostEditor}
            className="inline-flex items-center gap-1 rounded px-2 py-1 hover:bg-[#2C3338] hover:text-[#72AEE6]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Post</span>
          </button>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {/* Live Cloud / Local Sync Status Pill */}
          <span
            className={`hidden items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${
              storageMode === "cloud"
                ? syncStatus === "error"
                  ? "bg-rose-500/20 text-rose-300"
                  : "bg-emerald-500/20 text-emerald-300"
                : "bg-amber-500/20 text-amber-300"
            }`}
          >
            {syncStatus === "saving" ? (
              <>
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>Syncing D1...</span>
              </>
            ) : storageMode === "cloud" ? (
              <>
                <Cloud className="h-3 w-3" />
                <span>
                  {syncStatus === "saved" ? "Synced to D1" : "Cloudflare D1 + R2"}
                </span>
              </>
            ) : (
              <>
                <CloudOff className="h-3 w-3" />
                <span>Local Dev Mode</span>
              </>
            )}
          </span>

          <button
            type="button"
            onClick={logoutAdmin}
            className="inline-flex items-center gap-1 text-[#C3C4C7] hover:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </header>

      {toast && (
        <div className="fixed right-5 top-14 z-50 flex items-center gap-2 rounded border-l-4 border-[#00A32A] bg-white px-4 py-3 text-xs font-semibold text-[#1D2327] shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#00A32A]" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex min-h-[calc(100vh-40px)]">
        {/* Left Sidebar */}
        <aside
          className={`${
            mobileNavOpen ? "fixed inset-y-10 left-0 z-30 block" : "hidden"
          } w-56 shrink-0 bg-[#1D2327] py-3 text-[#F0F0F1] lg:static lg:block`}
        >
          <nav className="space-y-0.5">
            {wpSidebarItems.map(({ id, label, Icon, badge }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setActiveTab(id);
                    if (id === "posts") setPostView("list");
                    setMobileNavOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-[13px] font-medium transition ${
                    active
                      ? "bg-[#2271B1] font-semibold text-white"
                      : "text-[#F0F0F1] hover:bg-[#2C3338] hover:text-[#72AEE6]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 opacity-90" />
                    <span>{label}</span>
                  </span>
                  {badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#2C3338] text-[#C3C4C7]"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {activeTab === "posts" && (
            <div className="mt-1 space-y-1 bg-[#2C3338] py-2 pl-10 pr-4 text-xs">
              <button
                type="button"
                onClick={() => setPostView("list")}
                className={`block w-full text-left ${
                  postView === "list"
                    ? "font-bold text-white"
                    : "text-[#C3C4C7] hover:text-[#72AEE6]"
                }`}
              >
                All Posts
              </button>
              <button
                type="button"
                onClick={openNewPostEditor}
                className={`block w-full text-left ${
                  postView === "editor" && !editingSlug
                    ? "font-bold text-white"
                    : "text-[#C3C4C7] hover:text-[#72AEE6]"
                }`}
              >
                Add New Post
              </button>
            </div>
          )}
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 overflow-x-hidden p-4 sm:p-6">
          {/* TAB 1: DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-normal text-[#1D2327]">Dashboard</h1>
                <div className="flex flex-wrap gap-2">
                  {storageMode === "cloud" && (
                    <button
                      type="button"
                      disabled={seedingCloud}
                      onClick={handleSeedCloud}
                      className="inline-flex items-center gap-1.5 rounded border border-emerald-600 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-600 hover:text-white disabled:opacity-60"
                    >
                      {seedingCloud ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Cloud className="h-3.5 w-3.5" />
                      )}
                      Push Full Sync to D1
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab("scripts")}
                    className="inline-flex items-center gap-1.5 rounded border border-[#2271B1] bg-white px-3.5 py-2 text-xs font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white"
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    AdSense / Analytics Code
                  </button>
                  <button
                    type="button"
                    onClick={openNewPostEditor}
                    className="inline-flex items-center gap-1.5 rounded bg-[#2271B1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#135E96]"
                  >
                    <Plus className="h-4 w-4" />
                    Write New Article
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: "Published Articles",
                    value: publishedCount,
                    sub: `${draftCount} Drafts`,
                    tab: "posts",
                  },
                  {
                    label: "Portfolio Projects",
                    value: cms.projects.length,
                    sub: `${cms.projects.filter((p) => p.featured).length} Featured on Home`,
                    tab: "portfolio",
                  },
                  {
                    label: "Menu & Sub-Menus",
                    value: cms.services.length,
                    sub: `${cms.serviceCategories.length} Mega Columns • ${cms.navMenus.length} Top Links`,
                    tab: "menus",
                  },
                  {
                    label: "Contact Enquiries",
                    value: cms.enquiries.length,
                    sub: storageMode === "cloud" ? "Live D1 Inbox" : "Local Dev Inbox",
                    tab: "enquiries",
                  },
                ].map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={() => setActiveTab(card.tab)}
                    className="rounded border border-[#C3C4C7] bg-white p-5 text-left shadow-sm transition hover:border-[#2271B1]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {card.label}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-[#2271B1]">
                      {card.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                  <div className="border-b border-[#C3C4C7] px-4 py-3 text-sm font-semibold">
                    Quick Draft
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!quickDraft.title.trim()) return;
                      savePost({
                        ...EMPTY_POST,
                        title: quickDraft.title.trim(),
                        status: "draft",
                        contentHtml: `<p>${
                          quickDraft.content.trim() || "Draft notes..."
                        }</p>`,
                        excerpt: quickDraft.content.trim(),
                      });
                      setQuickDraft({ title: "", content: "" });
                      showToast("Quick Draft saved under Posts!");
                    }}
                    className="space-y-3 p-4"
                  >
                    <input
                      type="text"
                      value={quickDraft.title}
                      onChange={(e) =>
                        setQuickDraft({ ...quickDraft, title: e.target.value })
                      }
                      placeholder="Title"
                      className="w-full rounded border border-[#8C8F94] px-3 py-2 text-sm outline-none focus:border-[#2271B1]"
                    />
                    <textarea
                      rows={4}
                      value={quickDraft.content}
                      onChange={(e) =>
                        setQuickDraft({ ...quickDraft, content: e.target.value })
                      }
                      placeholder="What's on your mind?"
                      className="w-full rounded border border-[#8C8F94] px-3 py-2 text-sm outline-none focus:border-[#2271B1]"
                    />
                    <button
                      type="submit"
                      className="rounded border border-[#2271B1] bg-[#F6F7F7] px-4 py-1.5 text-xs font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white"
                    >
                      Save Draft
                    </button>
                  </form>
                </div>

                <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                  <div className="border-b border-[#C3C4C7] px-4 py-3 text-sm font-semibold">
                    Cloudflare Stack &amp; Security Status
                  </div>
                  <div className="space-y-2.5 p-4 text-xs text-slate-600">
                    {[
                      `Storage Backend: ${
                        storageMode === "cloud"
                          ? "Connected to Cloudflare D1 + R2 Media Bucket"
                          : "Local Dev Mode (auto-connects to D1 + R2 on Cloudflare Pages)"
                      }`,
                      "Images auto-compress to lightweight WebP before uploading to R2",
                      "Zero PHP / Zero WordPress plugins — immune to wp-admin spam hacks",
                      "HttpOnly session cookies, SHA-256 hashing, CSP & XSS Sanitizer active",
                    ].map((line) => (
                      <div key={line} className="flex items-start gap-2">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00A32A]" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2A: POSTS LIST */}
          {activeTab === "posts" && postView === "list" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-normal text-[#1D2327]">Posts</h1>
                  <button
                    type="button"
                    onClick={openNewPostEditor}
                    className="rounded border border-[#2271B1] bg-[#F6F7F7] px-3 py-1 text-xs font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white"
                  >
                    Add New Post
                  </button>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={postSearch}
                    onChange={(e) => setPostSearch(e.target.value)}
                    placeholder="Search posts..."
                    className="w-full rounded border border-[#8C8F94] bg-white py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#2271B1]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                {[
                  { id: "all", label: `All (${cms.posts.length})` },
                  { id: "published", label: `Published (${publishedCount})` },
                  { id: "draft", label: `Drafts (${draftCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setPostFilter(f.id)}
                    className={
                      postFilter === f.id
                        ? "font-bold text-[#1D2327]"
                        : "text-[#2271B1] hover:underline"
                    }
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto rounded border border-[#C3C4C7] bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#C3C4C7] bg-[#F6F7F7] text-[#1D2327]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Title</th>
                      <th className="px-4 py-3 font-semibold">Author</th>
                      <th className="px-4 py-3 font-semibold">Category</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredPosts.map((post) => (
                      <tr key={post.slug} className="hover:bg-[#F6F7F7]">
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => openEditPostEditor(post)}
                            className="text-left font-semibold text-[#2271B1] hover:underline"
                          >
                            {post.title}
                          </button>
                          <div className="mt-1 flex items-center gap-2 text-[11px]">
                            <button
                              type="button"
                              onClick={() => openEditPostEditor(post)}
                              className="text-[#2271B1] hover:underline"
                            >
                              Edit
                            </button>
                            <span className="text-slate-300">|</span>
                            <Link
                              to={`/blog/${post.slug}`}
                              target="_blank"
                              className="text-[#2271B1] hover:underline"
                            >
                              View
                            </Link>
                            <span className="text-slate-300">|</span>
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm(`Delete "${post.title}"?`)) {
                                  deletePost(post.slug);
                                  showToast("Post deleted.");
                                }
                              }}
                              className="text-[#B32D2E] hover:underline"
                            >
                              Trash
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {post.author?.name || "Digital Bhera"}
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded bg-blue-50 px-2 py-0.5 font-medium text-[#2271B1]">
                            {post.category}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              post.status === "draft"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {post.status === "draft" ? "Draft" : "Published"}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{post.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2B: WORDPRESS POST EDITOR WITH R2 MEDIA UPLOADS */}
          {activeTab === "posts" && postView === "editor" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-normal text-[#1D2327]">
                    {editingSlug ? "Edit Post" : "Add New Post"}
                  </h1>
                  <button
                    type="button"
                    onClick={() => setPostView("list")}
                    className="rounded border border-[#8C8F94] bg-white px-3 py-1 text-xs font-medium text-[#1D2327] hover:bg-slate-50"
                  >
                    ← Back to All Posts
                  </button>
                </div>

                {editingSlug && (
                  <Link
                    to={`/blog/${editingSlug}`}
                    target="_blank"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2271B1] hover:underline"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview Live Article
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="space-y-4 xl:col-span-9">
                  <input
                    type="text"
                    value={postDraft.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPostDraft((prev) => ({
                        ...prev,
                        title: val,
                        slug: editingSlug ? prev.slug : slugify(val),
                      }));
                    }}
                    placeholder="Add title"
                    className="w-full rounded border border-[#8C8F94] bg-white px-4 py-3 text-xl font-semibold text-[#1D2327] outline-none focus:border-[#2271B1]"
                  />

                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                    <span className="font-semibold">Permalink:</span>
                    <span className="text-slate-500">{COMPANY.domain}/blog/</span>
                    <input
                      type="text"
                      value={postDraft.slug}
                      onChange={(e) =>
                        setPostDraft({
                          ...postDraft,
                          slug: slugify(e.target.value),
                        })
                      }
                      placeholder="your-article-slug"
                      className="min-w-[200px] rounded border border-[#C3C4C7] bg-white px-2 py-0.5 font-mono text-xs text-[#2271B1] outline-none focus:border-[#2271B1]"
                    />
                  </div>

                  <div className="overflow-hidden rounded border border-[#C3C4C7] bg-white shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C3C4C7] bg-[#F6F7F7] px-3 py-2">
                      <div>
                        <input
                          ref={mediaInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          onChange={handleUploadMediaToEditor}
                          className="hidden"
                        />
                        <button
                          type="button"
                          disabled={uploadingSlot === "editor"}
                          onClick={() => mediaInputRef.current?.click()}
                          className="inline-flex items-center gap-1.5 rounded border border-[#2271B1] bg-white px-3 py-1 text-xs font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white disabled:opacity-60"
                        >
                          {uploadingSlot === "editor" ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          {uploadingSlot === "editor"
                            ? "Uploading WebP to R2..."
                            : "Add Media (R2 WebP)"}
                        </button>
                      </div>

                      <div className="flex items-center rounded border border-[#C3C4C7] bg-[#E5E7EB] p-0.5 text-xs">
                        <button
                          type="button"
                          onClick={() => setEditorMode("visual")}
                          className={`rounded px-3 py-1 font-semibold ${
                            editorMode === "visual"
                              ? "bg-white text-[#1D2327] shadow-sm"
                              : "text-slate-600"
                          }`}
                        >
                          Visual
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (visualEditorRef.current) {
                              setPostDraft((prev) => ({
                                ...prev,
                                contentHtml: visualEditorRef.current.innerHTML,
                              }));
                            }
                            setEditorMode("html");
                          }}
                          className={`rounded px-3 py-1 font-semibold ${
                            editorMode === "html"
                              ? "bg-white text-[#1D2327] shadow-sm"
                              : "text-slate-600"
                          }`}
                        >
                          Code (HTML)
                        </button>
                      </div>
                    </div>

                    {editorMode === "visual" && (
                      <div className="flex flex-wrap items-center gap-1 border-b border-[#C3C4C7] bg-[#F6F7F7] px-2.5 py-1.5">
                        {[
                          { label: "H2", Icon: Heading2, fn: () => execFormat("formatBlock", "H2") },
                          { label: "H3", Icon: Heading3, fn: () => execFormat("formatBlock", "H3") },
                          { label: "Bold", Icon: Bold, fn: () => execFormat("bold") },
                          { label: "Italic", Icon: Italic, fn: () => execFormat("italic") },
                          { label: "Underline", Icon: Underline, fn: () => execFormat("underline") },
                          { label: "Bullet List", Icon: List, fn: () => execFormat("insertUnorderedList") },
                          { label: "Numbered List", Icon: ListOrdered, fn: () => execFormat("insertOrderedList") },
                          { label: "Quote", Icon: Quote, fn: () => execFormat("formatBlock", "BLOCKQUOTE") },
                          { label: "Code Block", Icon: Code, fn: () => execFormat("formatBlock", "PRE") },
                          { label: "Align Left", Icon: AlignLeft, fn: () => execFormat("justifyLeft") },
                          { label: "Align Center", Icon: AlignCenter, fn: () => execFormat("justifyCenter") },
                          { label: "Insert Link", Icon: Link2, fn: handleInsertLink },
                          { label: "Image URL", Icon: ImageIcon, fn: handleInsertImageUrl },
                        ].map(({ label, Icon, fn }) => (
                          <button
                            key={label}
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              fn();
                            }}
                            title={label}
                            className="flex h-8 w-8 items-center justify-center rounded border border-transparent text-[#3C434A] hover:border-[#C3C4C7] hover:bg-white hover:text-[#2271B1]"
                          >
                            <Icon className="h-4 w-4" />
                          </button>
                        ))}
                      </div>
                    )}

                    {editorMode === "visual" ? (
                      <div
                        ref={visualEditorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onInput={(e) =>
                          setPostDraft((prev) => ({
                            ...prev,
                            contentHtml: e.currentTarget.innerHTML,
                          }))
                        }
                        className="min-h-[380px] p-5 text-sm leading-relaxed text-[#1D2327] outline-none [&_a]:text-[#2271B1] [&_a]:underline [&_blockquote]:my-3 [&_blockquote]:border-l-4 [&_blockquote]:border-[#2271B1] [&_blockquote]:bg-blue-50/60 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_h2]:my-4 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:my-3 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-bold [&_img]:my-3 [&_img]:max-w-full [&_img]:rounded-lg [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:my-3 [&_pre]:rounded [&_pre]:bg-slate-900 [&_pre]:p-3 [&_pre]:text-xs [&_pre]:text-sky-200 [&_ul]:list-disc [&_ul]:pl-6"
                      />
                    ) : (
                      <textarea
                        rows={18}
                        value={postDraft.contentHtml}
                        onChange={(e) =>
                          setPostDraft({ ...postDraft, contentHtml: e.target.value })
                        }
                        className="w-full p-4 font-mono text-xs leading-relaxed text-[#1D2327] outline-none"
                      />
                    )}
                  </div>

                  <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                    <div className="border-b border-[#C3C4C7] px-4 py-2.5 text-xs font-bold text-[#1D2327]">
                      Excerpt (Card &amp; Overview Summary)
                    </div>
                    <div className="p-4">
                      <textarea
                        rows={3}
                        value={postDraft.excerpt}
                        onChange={(e) =>
                          setPostDraft({ ...postDraft, excerpt: e.target.value })
                        }
                        placeholder="Write a 1-2 sentence summary shown on the Blog Hub card."
                        className="w-full rounded border border-[#8C8F94] p-2.5 text-xs outline-none focus:border-[#2271B1]"
                      />
                    </div>
                  </div>

                  <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                    <div className="border-b border-[#C3C4C7] px-4 py-2.5 text-xs font-bold text-[#1D2327]">
                      SEO Settings &amp; Google Preview
                    </div>
                    <div className="space-y-3 p-4">
                      <div className="rounded border border-slate-200 bg-[#F9FAFB] p-3">
                        <p className="text-[11px] text-slate-500">
                          {COMPANY.domain}/blog/{postDraft.slug || "article-slug"}
                        </p>
                        <p className="text-base font-medium text-[#1A0DAB]">
                          {postDraft.metaTitle ||
                            postDraft.title ||
                            "Post Title | Digital Bhera"}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {postDraft.metaDescription ||
                            postDraft.excerpt ||
                            "Add a custom meta description for Google search results."}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-semibold">
                            SEO Meta Title
                          </label>
                          <input
                            type="text"
                            value={postDraft.metaTitle || ""}
                            onChange={(e) =>
                              setPostDraft({ ...postDraft, metaTitle: e.target.value })
                            }
                            className="w-full rounded border border-[#8C8F94] px-3 py-1.5 text-xs outline-none focus:border-[#2271B1]"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-semibold">
                            Read Time
                          </label>
                          <input
                            type="text"
                            value={postDraft.readTime || ""}
                            onChange={(e) =>
                              setPostDraft({ ...postDraft, readTime: e.target.value })
                            }
                            className="w-full rounded border border-[#8C8F94] px-3 py-1.5 text-xs outline-none focus:border-[#2271B1]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold">
                          SEO Meta Description
                        </label>
                        <textarea
                          rows={2}
                          value={postDraft.metaDescription || ""}
                          onChange={(e) =>
                            setPostDraft({
                              ...postDraft,
                              metaDescription: e.target.value,
                            })
                          }
                          className="w-full rounded border border-[#8C8F94] p-2 text-xs outline-none focus:border-[#2271B1]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Sidebar Metaboxes */}
                <div className="space-y-4 xl:col-span-3">
                  <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                    <div className="border-b border-[#C3C4C7] px-4 py-2.5 text-xs font-bold">
                      Publish
                    </div>
                    <div className="space-y-3 p-4 text-xs">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleSavePost("draft")}
                          className="rounded border border-[#8C8F94] bg-[#F6F7F7] px-3 py-1.5 font-semibold text-[#1D2327] hover:bg-slate-100"
                        >
                          Save Draft
                        </button>
                        <span className="font-semibold capitalize text-slate-500">
                          Status: {postDraft.status}
                        </span>
                      </div>

                      <div>
                        <label className="mb-1 block font-semibold text-slate-600">
                          Author Name
                        </label>
                        <input
                          type="text"
                          value={postDraft.author?.name || ""}
                          onChange={(e) =>
                            setPostDraft({
                              ...postDraft,
                              author: {
                                ...(postDraft.author || {}),
                                name: e.target.value,
                              },
                            })
                          }
                          className="w-full rounded border border-[#8C8F94] px-2.5 py-1.5 text-xs"
                        />
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                        {editingSlug ? (
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm("Move this post to trash?")) {
                                deletePost(editingSlug);
                                setPostView("list");
                                showToast("Post deleted.");
                              }
                            }}
                            className="font-semibold text-[#B32D2E] hover:underline"
                          >
                            Move to Trash
                          </button>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          onClick={() => handleSavePost("published")}
                          className="inline-flex items-center gap-1.5 rounded bg-[#2271B1] px-4 py-2 font-semibold text-white hover:bg-[#135E96]"
                        >
                          <Save className="h-3.5 w-3.5" />
                          {editingSlug ? "Update" : "Publish"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                    <div className="border-b border-[#C3C4C7] px-4 py-2.5 text-xs font-bold">
                      Categories
                    </div>
                    <div className="space-y-2 p-4 text-xs">
                      <div className="max-h-40 space-y-1.5 overflow-y-auto">
                        {cms.blogCategories.map((cat) => (
                          <label
                            key={cat}
                            className="flex cursor-pointer items-center gap-2"
                          >
                            <input
                              type="radio"
                              name="wp-category"
                              checked={postDraft.category === cat}
                              onChange={() =>
                                setPostDraft({ ...postDraft, category: cat })
                              }
                            />
                            <span>{cat}</span>
                          </label>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowNewCat((p) => !p)}
                        className="mt-2 font-semibold text-[#2271B1] hover:underline"
                      >
                        + Add New Category
                      </button>

                      {showNewCat && (
                        <div className="mt-2 flex gap-1.5">
                          <input
                            type="text"
                            value={newCatName}
                            onChange={(e) => setNewCatName(e.target.value)}
                            placeholder="New category"
                            className="flex-1 rounded border border-[#8C8F94] px-2 py-1 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!newCatName.trim()) return;
                              addBlogCategory(newCatName.trim());
                              setPostDraft({
                                ...postDraft,
                                category: newCatName.trim(),
                              });
                              setNewCatName("");
                              setShowNewCat(false);
                            }}
                            className="rounded bg-[#2271B1] px-2.5 py-1 text-xs font-semibold text-white"
                          >
                            Add
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                    <div className="border-b border-[#C3C4C7] px-4 py-2.5 text-xs font-bold">
                      Tags
                    </div>
                    <div className="p-4 text-xs">
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              addTagsFromInput();
                            }
                          }}
                          placeholder="e.g. AI, SEO, React"
                          className="flex-1 rounded border border-[#8C8F94] px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={addTagsFromInput}
                          className="rounded border border-[#2271B1] px-2.5 py-1 font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white"
                        >
                          Add
                        </button>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {(postDraft.tags || []).map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium"
                          >
                            {t}
                            <button
                              type="button"
                              onClick={() =>
                                setPostDraft((prev) => ({
                                  ...prev,
                                  tags: prev.tags.filter((x) => x !== t),
                                }))
                              }
                              className="text-slate-400 hover:text-rose-600"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="rounded border border-[#C3C4C7] bg-white shadow-sm">
                    <div className="border-b border-[#C3C4C7] px-4 py-2.5 text-xs font-bold">
                      Featured Image (R2 WebP)
                    </div>
                    <div className="space-y-3 p-4 text-xs">
                      {postDraft.coverImage ? (
                        <div className="space-y-2">
                          <img
                            src={postDraft.coverImage}
                            alt="Featured preview"
                            className="aspect-video w-full rounded border object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setPostDraft({ ...postDraft, coverImage: "" })
                            }
                            className="font-semibold text-[#B32D2E] hover:underline"
                          >
                            Remove featured image
                          </button>
                        </div>
                      ) : (
                        <p className="text-slate-500">No featured image set.</p>
                      )}

                      <input
                        ref={featuredInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={handleFeaturedImageUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        disabled={uploadingSlot === "featured"}
                        onClick={() => featuredInputRef.current?.click()}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-[#2271B1] bg-[#F6F7F7] py-1.5 font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white disabled:opacity-60"
                      >
                        {uploadingSlot === "featured" ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Upload className="h-3.5 w-3.5" />
                        )}
                        {uploadingSlot === "featured"
                          ? "Uploading to R2..."
                          : "Upload Featured Image"}
                      </button>

                      <input
                        type="text"
                        value={postDraft.coverImage || ""}
                        onChange={(e) =>
                          setPostDraft({ ...postDraft, coverImage: e.target.value })
                        }
                        placeholder="Or paste image URL (/api/media/...)"
                        className="w-full rounded border border-[#8C8F94] px-2.5 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PORTFOLIO MANAGER WITH R2 UPLOADS */}
          {activeTab === "portfolio" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-normal text-[#1D2327]">
                    Portfolio Projects
                  </h1>
                  <button
                    type="button"
                    onClick={openNewProject}
                    className="rounded border border-[#2271B1] bg-[#F6F7F7] px-3 py-1 text-xs font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white"
                  >
                    + Add New Project
                  </button>
                </div>
              </div>

              {showProjectForm && (
                <form
                  onSubmit={handleSaveProject}
                  className="space-y-4 rounded border border-[#C3C4C7] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b pb-3">
                    <h2 className="text-sm font-bold">
                      {editingProjectId
                        ? "Edit Portfolio Project"
                        : "Add New Portfolio Project"}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowProjectForm(false)}
                      className="text-xs text-slate-500 hover:text-slate-800"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Project Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={projectForm.title}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, title: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Portfolio Type (Click Behavior) *
                      </label>
                      <select
                        value={projectForm.projectType}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            projectType: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs font-semibold"
                      >
                        <option value="website">
                          Website (Opens Live URL Directly)
                        </option>
                        <option value="android-app">
                          Android / Mobile App (Opens Detail Page)
                        </option>
                        <option value="ai-system">
                          AI &amp; Data System (Opens Detail Page)
                        </option>
                        <option value="web-app">
                          Web App / SaaS (Opens Detail Page)
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Display Domain / Subtitle *
                      </label>
                      <input
                        type="text"
                        required
                        value={projectForm.domain}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, domain: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Live Website URL
                      </label>
                      <input
                        type="text"
                        value={projectForm.liveUrl || ""}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, liveUrl: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Play Store / App Download URL
                      </label>
                      <input
                        type="text"
                        value={projectForm.playStoreUrl || ""}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            playStoreUrl: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Category
                      </label>
                      <input
                        type="text"
                        list="portfolio-cats"
                        value={projectForm.category}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            category: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                      <datalist id="portfolio-cats">
                        {cms.portfolioCategories.map((c) => (
                          <option key={c} value={c} />
                        ))}
                      </datalist>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Industry Subtitle
                      </label>
                      <input
                        type="text"
                        value={projectForm.industry}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            industry: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Client &amp; Delivery Timeline
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Client"
                          value={projectForm.client}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, client: e.target.value })
                          }
                          className="w-1/2 rounded border border-[#8C8F94] px-2.5 py-2 text-xs"
                        />
                        <input
                          type="text"
                          placeholder="8 Weeks"
                          value={projectForm.timeline}
                          onChange={(e) =>
                            setProjectForm({
                              ...projectForm,
                              timeline: e.target.value,
                            })
                          }
                          className="w-1/2 rounded border border-[#8C8F94] px-2.5 py-2 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Tech Stack (comma separated)
                      </label>
                      <input
                        type="text"
                        value={projectForm.techStackText}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            techStackText: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Main Cover Screenshot (R2 WebP Upload or URL)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={projectForm.image}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, image: e.target.value })
                          }
                          className="flex-1 rounded border border-[#8C8F94] px-3 py-2 text-xs"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#2271B1] bg-[#F6F7F7] px-3 py-2 text-xs font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white">
                          {uploadingSlot === "project-cover" ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Upload className="h-3.5 w-3.5" />
                          )}
                          <span>
                            {uploadingSlot === "project-cover" ? "Saving..." : "Upload"}
                          </span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            onChange={handleProjectImageUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                      <label className="mt-2.5 inline-flex items-center gap-2 text-xs font-semibold">
                        <input
                          type="checkbox"
                          checked={!!projectForm.featured}
                          onChange={(e) =>
                            setProjectForm({
                              ...projectForm,
                              featured: e.target.checked,
                            })
                          }
                        />
                        Feature in Homepage Portfolio Carousel
                      </label>
                    </div>

                    <div>
                      <div className="mb-1 flex items-center justify-between">
                        <label className="text-xs font-semibold">
                          Additional Gallery Screenshots (one per line)
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#2271B1] hover:underline">
                          {uploadingSlot === "project-gallery" && (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          )}
                          + Upload to R2
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            onChange={handleExtraScreenshotUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                      <textarea
                        rows={2}
                        value={projectForm.galleryText || ""}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            galleryText: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Short Summary
                      </label>
                      <textarea
                        rows={3}
                        value={projectForm.shortDesc}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            shortDesc: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Key Features (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={projectForm.featuresText || ""}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            featuresText: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Results (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={projectForm.resultsText || ""}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            resultsText: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        The Challenge
                      </label>
                      <textarea
                        rows={2}
                        value={projectForm.challenge}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            challenge: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Our Solution
                      </label>
                      <textarea
                        rows={2}
                        value={projectForm.solution}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            solution: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="rounded bg-[#2271B1] px-5 py-2 text-xs font-semibold text-white hover:bg-[#135E96]"
                  >
                    {editingProjectId ? "Update Project" : "Publish Project"}
                  </button>
                </form>
              )}

              <div className="overflow-x-auto rounded border border-[#C3C4C7] bg-white shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#C3C4C7] bg-[#F6F7F7]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Project</th>
                      <th className="px-4 py-3 font-semibold">Type &amp; Action</th>
                      <th className="px-4 py-3 font-semibold">Category</th>
                      <th className="px-4 py-3 font-semibold">Featured</th>
                      <th className="px-4 py-3 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cms.projects.map((proj) => {
                      const badge =
                        TYPE_BADGE_MAP[proj.projectType] || TYPE_BADGE_MAP.website;
                      return (
                        <tr key={proj.id} className="hover:bg-[#F6F7F7]">
                          <td className="px-4 py-3">
                            <p className="font-semibold text-[#1D2327]">
                              {proj.title}
                            </p>
                            <p className="font-mono text-[11px] text-slate-500">
                              {proj.domain}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${badge.cls}`}
                            >
                              {badge.label}
                            </span>
                            <p className="mt-1 text-[10.5px] text-slate-500">
                              {proj.projectType === "website"
                                ? "Opens live URL"
                                : `Opens /portfolio/${proj.id}`}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-[#2271B1]">
                            {proj.category}
                          </td>
                          <td className="px-4 py-3">
                            {proj.featured ? (
                              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                                Yes
                              </span>
                            ) : (
                              <span className="text-slate-400">No</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <Link
                              to={`/portfolio/${proj.id}`}
                              target="_blank"
                              className="mr-3 font-semibold text-slate-600 hover:underline"
                            >
                              View
                            </Link>
                            <button
                              type="button"
                              onClick={() => openEditProject(proj)}
                              className="mr-3 font-semibold text-[#2271B1] hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm(`Delete "${proj.title}"?`)) {
                                  deleteProject(proj.id);
                                  showToast("Project removed.");
                                }
                              }}
                              className="font-semibold text-[#B32D2E] hover:underline"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: MENUS & SUB-MENUS */}
          {activeTab === "menus" && (
            <div className="space-y-5">
              <h1 className="text-2xl font-normal text-[#1D2327]">
                Appearance — Menus &amp; Sub-Menus
              </h1>

              <div className="flex flex-wrap gap-2 border-b border-[#C3C4C7]">
                {[
                  { id: "top-menu", label: `Top Navbar Menu (${cms.navMenus.length})` },
                  {
                    id: "categories",
                    label: `Mega Menu Columns (${cms.serviceCategories.length})`,
                  },
                  {
                    id: "sub-services",
                    label: `Sub-Menu Services (${cms.services.length})`,
                  },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMenuSubTab(t.id)}
                    className={`rounded-t border border-b-0 px-4 py-2 text-xs font-semibold ${
                      menuSubTab === t.id
                        ? "border-[#C3C4C7] bg-white text-[#1D2327]"
                        : "border-transparent bg-[#E5E7EB] text-slate-600 hover:bg-white/60"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {menuSubTab === "top-menu" && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!navForm.label.trim()) return;
                      saveNavMenuItem(navForm, navForm.id);
                      setNavForm({
                        id: null,
                        label: "",
                        path: "",
                        type: "link",
                        visible: true,
                      });
                      showToast("Top navigation menu updated!");
                    }}
                    className="space-y-3 rounded border border-[#C3C4C7] bg-white p-5 shadow-sm lg:col-span-4"
                  >
                    <h2 className="text-sm font-bold">
                      {navForm.id ? "Edit Menu Link" : "Add Menu Item"}
                    </h2>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Navigation Label *
                      </label>
                      <input
                        type="text"
                        required
                        value={navForm.label}
                        onChange={(e) =>
                          setNavForm({ ...navForm, label: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        URL Path *
                      </label>
                      <input
                        type="text"
                        required
                        value={navForm.path}
                        onChange={(e) =>
                          setNavForm({ ...navForm, path: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Item Type
                      </label>
                      <select
                        value={navForm.type}
                        onChange={(e) =>
                          setNavForm({ ...navForm, type: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      >
                        <option value="link">Standard Link</option>
                        <option value="mega">Services Mega Menu Dropdown</option>
                      </select>
                    </div>
                    <label className="flex items-center gap-2 text-xs font-semibold">
                      <input
                        type="checkbox"
                        checked={navForm.visible}
                        onChange={(e) =>
                          setNavForm({ ...navForm, visible: e.target.checked })
                        }
                      />
                      Visible in Header
                    </label>
                    <div className="flex gap-2 pt-1">
                      <button
                        type="submit"
                        className="rounded bg-[#2271B1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#135E96]"
                      >
                        {navForm.id ? "Update Item" : "Add to Menu"}
                      </button>
                      {navForm.id && (
                        <button
                          type="button"
                          onClick={() =>
                            setNavForm({
                              id: null,
                              label: "",
                              path: "",
                              type: "link",
                              visible: true,
                            })
                          }
                          className="rounded border px-3 py-2 text-xs"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="rounded border border-[#C3C4C7] bg-white p-5 shadow-sm lg:col-span-8">
                    <h2 className="mb-3 text-sm font-bold">Header Menu Structure</h2>
                    <div className="space-y-2">
                      {cms.navMenus.map((item, idx) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded border border-slate-200 bg-[#F6F7F7] px-4 py-2.5 text-xs"
                        >
                          <div>
                            <span className="font-bold text-[#1D2327]">
                              {item.label}
                            </span>
                            <span className="ml-2 font-mono text-slate-500">
                              {item.path}
                            </span>
                            {item.type === "mega" && (
                              <span className="ml-2 rounded bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-[#2271B1]">
                                Mega Menu
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => moveNavMenuItem(idx, -1)}
                              disabled={idx === 0}
                              className="rounded border bg-white p-1 disabled:opacity-40"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveNavMenuItem(idx, 1)}
                              disabled={idx === cms.navMenus.length - 1}
                              className="rounded border bg-white p-1 disabled:opacity-40"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setNavForm(item)}
                              className="ml-2 font-semibold text-[#2271B1] hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                deleteNavMenuItem(item.id);
                                showToast("Menu item removed.");
                              }}
                              className="ml-2 font-semibold text-[#B32D2E] hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {menuSubTab === "categories" && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!catForm.label.trim()) return;
                      saveServiceCategory(catForm, catForm.id);
                      setCatForm({ id: null, label: "", description: "" });
                      showToast("Mega Menu category saved!");
                    }}
                    className="space-y-3 rounded border border-[#C3C4C7] bg-white p-5 shadow-sm lg:col-span-4"
                  >
                    <h2 className="text-sm font-bold">
                      {catForm.id ? "Edit Column" : "Add Mega Menu Column"}
                    </h2>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Category Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={catForm.label}
                        onChange={(e) =>
                          setCatForm({ ...catForm, label: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={catForm.description}
                        onChange={(e) =>
                          setCatForm({ ...catForm, description: e.target.value })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded bg-[#2271B1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#135E96]"
                    >
                      {catForm.id ? "Update Column" : "Add Column"}
                    </button>
                  </form>

                  <div className="rounded border border-[#C3C4C7] bg-white p-5 shadow-sm lg:col-span-8">
                    <h2 className="mb-3 text-sm font-bold">
                      Active Mega Menu Columns
                    </h2>
                    <div className="space-y-2.5">
                      {cms.serviceCategories.map((cat) => {
                        const count = cms.services.filter(
                          (s) => s.categoryId === cat.id
                        ).length;
                        return (
                          <div
                            key={cat.id}
                            className="flex items-center justify-between rounded border border-slate-200 bg-[#F6F7F7] px-4 py-3 text-xs"
                          >
                            <div>
                              <p className="font-bold text-[#1D2327]">
                                {cat.name}{" "}
                                <span className="font-normal text-slate-500">
                                  ({count} sub-menu services)
                                </span>
                              </p>
                              <p className="mt-0.5 text-slate-500">
                                {cat.description}
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  setCatForm({
                                    id: cat.id,
                                    label: cat.label,
                                    description: cat.description,
                                  })
                                }
                                className="font-semibold text-[#2271B1] hover:underline"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `Delete column "${cat.name}" and its ${count} sub-menu services?`
                                    )
                                  ) {
                                    deleteServiceCategory(cat.id);
                                    showToast("Category removed.");
                                  }
                                }}
                                className="font-semibold text-[#B32D2E] hover:underline"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {menuSubTab === "sub-services" && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!serviceForm.title.trim()) return;
                      saveServiceItem(
                        {
                          ...serviceForm,
                          highlights: serviceForm.highlightsText
                            .split(",")
                            .map((h) => h.trim())
                            .filter(Boolean),
                          technologies: serviceForm.technologiesText
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean),
                        },
                        editingServiceSlug
                      );
                      setEditingServiceSlug(null);
                      setServiceForm(EMPTY_SERVICE);
                      showToast("Sub-menu service saved & live page updated!");
                    }}
                    className="space-y-3 rounded border border-[#C3C4C7] bg-white p-5 shadow-sm lg:col-span-5"
                  >
                    <h2 className="text-sm font-bold">
                      {editingServiceSlug
                        ? "Edit Sub-Menu Service"
                        : "Add New Sub-Menu Service"}
                    </h2>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Service Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={serviceForm.title}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            title: e.target.value,
                            slug: editingServiceSlug
                              ? serviceForm.slug
                              : slugify(e.target.value),
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold">
                          Parent Column
                        </label>
                        <select
                          value={serviceForm.categoryId}
                          onChange={(e) =>
                            setServiceForm({
                              ...serviceForm,
                              categoryId: e.target.value,
                            })
                          }
                          className="w-full rounded border border-[#8C8F94] px-2.5 py-2 text-xs"
                        >
                          {cms.serviceCategories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold">
                          URL Slug
                        </label>
                        <input
                          type="text"
                          value={serviceForm.slug}
                          onChange={(e) =>
                            setServiceForm({
                              ...serviceForm,
                              slug: slugify(e.target.value),
                            })
                          }
                          className="w-full rounded border border-[#8C8F94] px-2.5 py-2 font-mono text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Short Description
                      </label>
                      <textarea
                        rows={2}
                        value={serviceForm.shortDesc}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            shortDesc: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Hero Pitch
                      </label>
                      <textarea
                        rows={2}
                        value={serviceForm.heroPitch}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            heroPitch: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Highlights (comma separated)
                      </label>
                      <input
                        type="text"
                        value={serviceForm.highlightsText}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            highlightsText: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">
                        Technologies (comma separated)
                      </label>
                      <input
                        type="text"
                        value={serviceForm.technologiesText}
                        onChange={(e) =>
                          setServiceForm({
                            ...serviceForm,
                            technologiesText: e.target.value,
                          })
                        }
                        className="w-full rounded border border-[#8C8F94] px-3 py-1.5 text-xs"
                      />
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="submit"
                        className="rounded bg-[#2271B1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#135E96]"
                      >
                        {editingServiceSlug
                          ? "Update Service"
                          : "Add Sub-Menu Item"}
                      </button>
                      {editingServiceSlug && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingServiceSlug(null);
                            setServiceForm(EMPTY_SERVICE);
                          }}
                          className="rounded border px-3 py-2 text-xs"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="rounded border border-[#C3C4C7] bg-white p-5 shadow-sm lg:col-span-7">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-sm font-bold">
                        Sub-Menu Services ({filteredServices.length})
                      </h2>
                      <select
                        value={serviceFilterCat}
                        onChange={(e) => setServiceFilterCat(e.target.value)}
                        className="rounded border border-[#8C8F94] px-2.5 py-1 text-xs"
                      >
                        <option value="all">All Columns</option>
                        {cms.serviceCategories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="max-h-[540px] divide-y divide-slate-100 overflow-y-auto">
                      {filteredServices.map((srv) => (
                        <div
                          key={srv.slug}
                          className="flex items-center justify-between gap-3 py-2.5 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#1D2327]">
                              {srv.title}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {srv.categoryLabel} •{" "}
                              <span className="font-mono">
                                /services/{srv.slug}
                              </span>
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingServiceSlug(srv.slug);
                                setServiceForm({
                                  title: srv.title,
                                  slug: srv.slug,
                                  categoryId: srv.categoryId,
                                  shortDesc: srv.shortDesc || "",
                                  heroPitch: srv.heroPitch || "",
                                  highlightsText: (srv.highlights || []).join(", "),
                                  technologiesText: (srv.technologies || []).join(", "),
                                });
                              }}
                              className="font-semibold text-[#2271B1] hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm(`Remove "${srv.title}"?`)) {
                                  deleteServiceItem(srv.slug);
                                  showToast("Sub-menu service deleted.");
                                }
                              }}
                              className="font-semibold text-[#B32D2E] hover:underline"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: HEADER & FOOTER CODE (ADSENSE, ANALYTICS, META PIXEL) */}
          {activeTab === "scripts" && (
            <div className="max-w-4xl space-y-5">
              <div>
                <h1 className="text-2xl font-normal text-[#1D2327]">
                  Header &amp; Footer Code (AdSense, Analytics &amp; Pixels)
                </h1>
                <p className="mt-1 text-xs text-slate-600">
                  Saved directly to Cloudflare D1 and injected live across all
                  public pages on {COMPANY.displayDomain}.
                </p>
              </div>

              <div className="space-y-5 rounded border border-[#C3C4C7] bg-white p-6 shadow-sm">
                <label className="flex items-center justify-between rounded border border-slate-200 bg-[#F6F7F7] px-4 py-3 text-xs font-semibold">
                  <span>Enable Header &amp; Footer Injection on Public Pages</span>
                  <input
                    type="checkbox"
                    checked={scriptDraft.enabled}
                    onChange={(e) =>
                      setScriptDraft({ ...scriptDraft, enabled: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#2271B1]"
                  />
                </label>

                <div>
                  <p className="mb-2 text-xs font-bold text-[#1D2327]">
                    Quick Insert Templates (Appends to Header &lt;head&gt;):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SCRIPT_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() =>
                          setScriptDraft((prev) => ({
                            ...prev,
                            headCode: prev.headCode
                              ? `${prev.headCode}\n\n${preset.code}`
                              : preset.code,
                          }))
                        }
                        className="rounded border border-[#2271B1]/40 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-[#2271B1] transition hover:bg-[#2271B1] hover:text-white"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#1D2327]">
                    Header Scripts — Injected inside &lt;head&gt; (AdSense, GA4,
                    Search Console, Meta Pixel)
                  </label>
                  <textarea
                    rows={8}
                    value={scriptDraft.headCode}
                    onChange={(e) =>
                      setScriptDraft({ ...scriptDraft, headCode: e.target.value })
                    }
                    placeholder="Paste your AdSense <script>, GA4 gtag snippet, or <meta name='google-site-verification' ... /> here..."
                    className="w-full rounded border border-[#8C8F94] bg-[#0F172A] p-3.5 font-mono text-xs leading-relaxed text-sky-200 outline-none focus:border-[#2271B1]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#1D2327]">
                    Footer Scripts — Injected before closing &lt;/body&gt;
                    (Heatmaps, Chat Widgets, Custom JS)
                  </label>
                  <textarea
                    rows={6}
                    value={scriptDraft.footerCode}
                    onChange={(e) =>
                      setScriptDraft({
                        ...scriptDraft,
                        footerCode: e.target.value,
                      })
                    }
                    placeholder="Paste deferred footer scripts here..."
                    className="w-full rounded border border-[#8C8F94] bg-[#0F172A] p-3.5 font-mono text-xs leading-relaxed text-emerald-200 outline-none focus:border-[#2271B1]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                  <p className="max-w-xl text-[11px] text-slate-500">
                    Scripts pause automatically inside <code>/admin</code>. For
                    fastest Google AdSense crawler approval, also add your
                    publisher line in <code>public/ads.txt</code>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      saveScripts(scriptDraft);
                      showToast("Header & Footer scripts saved globally!");
                    }}
                    className="inline-flex items-center gap-1.5 rounded bg-[#2271B1] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#135E96]"
                  >
                    <Save className="h-4 w-4" />
                    Save Header &amp; Footer Code
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: ENQUIRIES INBOX */}
          {activeTab === "enquiries" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h1 className="text-2xl font-normal text-[#1D2327]">
                  Contact Enquiries ({cms.enquiries.length})
                </h1>
                {storageMode === "cloud" && (
                  <button
                    type="button"
                    onClick={() => {
                      refreshFromCloud();
                      showToast("Refreshed enquiries from Cloudflare D1.");
                    }}
                    className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#2271B1] hover:text-[#2271B1]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh Inbox
                  </button>
                )}
              </div>

              {cms.enquiries.length === 0 ? (
                <div className="rounded border border-[#C3C4C7] bg-white p-10 text-center text-sm text-slate-500">
                  No messages submitted yet. Messages sent from Contact Us and
                  Service pages appear here instantly.
                </div>
              ) : (
                <div className="space-y-3">
                  {cms.enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="rounded border border-[#C3C4C7] bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-[#1D2327]">
                            {enq.name}{" "}
                            <span className="font-normal text-slate-500">
                              ({enq.email} • {enq.phone})
                            </span>
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Received: {enq.receivedAt} • {enq.source}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          <a
                            href={getWhatsAppUrl(
                              `Hi ${enq.name}, thanks for contacting Digital Bhera!`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-emerald-600 hover:underline"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Reply WhatsApp
                          </a>
                          <button
                            type="button"
                            onClick={() => deleteEnquiry(enq.id)}
                            className="font-semibold text-[#B32D2E] hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="mt-3 rounded bg-[#F6F7F7] p-3 text-xs leading-relaxed text-slate-700">
                        {enq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: SECURITY, CLOUD SYNC & BACKUP */}
          {activeTab === "settings" && (
            <div className="max-w-3xl space-y-5">
              <h1 className="text-2xl font-normal text-[#1D2327]">
                Security, Cloud Sync &amp; Backup
              </h1>

              {/* Cloudflare D1 Sync Box */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded border border-[#C3C4C7] bg-white p-6 shadow-sm">
                <div>
                  <h2 className="flex items-center gap-2 text-sm font-bold text-[#1D2327]">
                    <Cloud className="h-4 w-4 text-[#2271B1]" />
                    Cloudflare D1 Synchronization
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Push all current articles, portfolio projects, menus, and
                    scripts to your live D1 database in one click.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={seedingCloud}
                  onClick={handleSeedCloud}
                  className="inline-flex items-center gap-1.5 rounded bg-[#2271B1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#135E96] disabled:opacity-60"
                >
                  {seedingCloud ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Cloud className="h-3.5 w-3.5" />
                  )}
                  Sync All to Cloudflare D1
                </button>
              </div>

              {/* Change Admin Password */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (passForm.next !== passForm.confirm) {
                    showToast("New passwords do not match.");
                    return;
                  }
                  const res = await updateAdminPassword(
                    passForm.current,
                    passForm.next
                  );
                  showToast(res.message);
                  if (res.ok) {
                    setPassForm({ current: "", next: "", confirm: "" });
                  }
                }}
                className="space-y-3 rounded border border-[#C3C4C7] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-[#1D2327]">
                  <KeyRound className="h-4 w-4 text-[#2271B1]" />
                  Change Admin Password (SHA-256)
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="password"
                    required
                    placeholder="Current Password"
                    value={passForm.current}
                    onChange={(e) =>
                      setPassForm({ ...passForm, current: e.target.value })
                    }
                    className="rounded border border-[#8C8F94] px-3 py-2 text-xs"
                  />
                  <input
                    type="password"
                    required
                    placeholder="New Password (8+ chars)"
                    value={passForm.next}
                    onChange={(e) =>
                      setPassForm({ ...passForm, next: e.target.value })
                    }
                    className="rounded border border-[#8C8F94] px-3 py-2 text-xs"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Confirm New Password"
                    value={passForm.confirm}
                    onChange={(e) =>
                      setPassForm({ ...passForm, confirm: e.target.value })
                    }
                    className="rounded border border-[#8C8F94] px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded bg-[#2271B1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#135E96]"
                >
                  Update Password
                </button>
              </form>

              {/* Export / Import / Reset */}
              <div className="space-y-4 rounded border border-[#C3C4C7] bg-white p-6 shadow-sm">
                <div>
                  <h2 className="text-sm font-bold">
                    Export CMS Data (JSON Backup)
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Download all articles, portfolio items, custom menus, and
                    Header/Footer scripts as a portable JSON backup.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([exportCmsJson()], {
                        type: "application/json",
                      });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "digitalbhera-cms-backup.json";
                      a.click();
                      URL.revokeObjectURL(url);
                      showToast("Backup downloaded!");
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded bg-[#2271B1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#135E96]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download JSON Backup
                  </button>
                </div>

                <div className="border-t pt-4">
                  <h2 className="text-sm font-bold">Import CMS JSON</h2>
                  <textarea
                    rows={4}
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder="Paste previously exported JSON here..."
                    className="mt-2 w-full rounded border border-[#8C8F94] p-2.5 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        importCmsJson(importText);
                        setImportText("");
                        showToast("CMS data restored successfully!");
                      } catch {
                        showToast("Invalid JSON format.");
                      }
                    }}
                    className="mt-2 rounded border border-[#2271B1] px-4 py-1.5 text-xs font-semibold text-[#2271B1] hover:bg-[#2271B1] hover:text-white"
                  >
                    Restore From JSON
                  </button>
                </div>

                <div className="border-t pt-4">
                  <h2 className="text-sm font-bold text-[#B32D2E]">
                    Reset to Factory Defaults
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    Restore original Digital Bhera posts, portfolio items, and
                    33+ services.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm("Reset all CMS edits back to defaults?")
                      ) {
                        resetCmsDefaults();
                        showToast("CMS reset to default data.");
                      }
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 rounded border border-[#B32D2E] px-4 py-2 text-xs font-semibold text-[#B32D2E] hover:bg-[#B32D2E] hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset All Data
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}