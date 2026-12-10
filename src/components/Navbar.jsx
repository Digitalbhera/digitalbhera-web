import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Phone,
  Mail,
  Code2,
  Megaphone,
  Palette,
  Smartphone,
  BrainCircuit,
  Layers,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import { COMPANY } from "../data/company";
import { useCms } from "../context/CmsContext";

const CATEGORY_ICONS = {
  "web-development": Code2,
  "digital-marketing": Megaphone,
  "web-design": Palette,
  "mobile-apps": Smartphone,
  "ai-ml-data": BrainCircuit,
};

export default function Navbar({ onOpenQuote }) {
  const { cms } = useCms();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openMobileCat, setOpenMobileCat] = useState(
    cms.serviceCategories[0]?.id || "web-development"
  );
  const megaRef = useRef(null);
  const closeTimeout = useRef(null);
  const location = useLocation();

  const visibleNavMenus = cms.navMenus.filter((m) => m.visible !== false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setMegaOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeout.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const isServicesActive = location.pathname.startsWith("/services");

  const navLinkClasses = ({ isActive }) =>
    `relative py-2 text-[14px] font-medium transition-colors ${
      isActive ? "font-semibold text-royal" : "text-slate-700 hover:text-royal"
    }`;

  const gridColsClass =
    cms.serviceCategories.length <= 3
      ? "grid-cols-3"
      : cms.serviceCategories.length === 4
      ? "grid-cols-4"
      : "grid-cols-5";

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/90 bg-white/95 py-2.5 shadow-nav backdrop-blur-md"
          : "border-slate-100 bg-white py-3.5"
      }`}
    >
      <div className="site-container relative flex items-center justify-between gap-4">
        <Link to="/" className="group shrink-0" aria-label="Digital Bhera Home">
          <BrandLogo variant="dark" compact={scrolled} />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          <nav className="flex items-center gap-7" aria-label="Main Navigation">
            {visibleNavMenus.map((item) => {
              if (item.type === "mega") {
                return (
                  <div
                    key={item.id}
                    ref={megaRef}
                    className="static"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((prev) => !prev)}
                      aria-expanded={megaOpen}
                      className={`relative inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors ${
                        isServicesActive || megaOpen
                          ? "font-semibold text-royal"
                          : "text-slate-700 hover:text-royal"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          megaOpen ? "rotate-180 text-royal" : ""
                        }`}
                      />
                      {isServicesActive && (
                        <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-royal" />
                      )}
                    </button>

                    {megaOpen && (
                      <div className="absolute left-0 right-0 top-full z-50 pt-3">
                        <div className="rounded-b-2xl rounded-t-md border border-slate-200/90 bg-white p-5 shadow-2xl">
                          <div className={`grid ${gridColsClass} gap-4`}>
                            {cms.serviceCategories.map((cat) => {
                              const Icon = CATEGORY_ICONS[cat.id] || Layers;
                              const catServices = cms.services.filter(
                                (s) => s.categoryId === cat.id
                              );
                              return (
                                <div
                                  key={cat.id}
                                  className="flex flex-col rounded-xl bg-[#F8FAFC] p-4"
                                >
                                  <div className="mb-3 flex items-center gap-2 border-b border-slate-200/80 pb-2.5">
                                    <Icon className="h-4 w-4 shrink-0 text-royal" />
                                    <h3 className="font-heading text-[11.5px] font-bold uppercase tracking-wide text-slate-800">
                                      {cat.name}
                                    </h3>
                                  </div>
                                  <ul className="space-y-2">
                                    {catServices.map((srv) => (
                                      <li key={srv.slug}>
                                        <Link
                                          to={`/services/${srv.slug}`}
                                          onClick={() => setMegaOpen(false)}
                                          className="group/item flex items-start gap-1.5 text-[12.5px] font-medium leading-snug text-slate-600 transition-colors hover:text-royal"
                                        >
                                          <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover/item:translate-x-0.5 group-hover/item:text-royal" />
                                          <span>{srv.title}</span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isExternal = item.path.startsWith("http");
              if (isExternal) {
                return (
                  <a
                    key={item.id}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 text-[14px] font-medium text-slate-700 hover:text-royal"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === "/"}
                  className={navLinkClasses}
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-royal" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex items-center gap-2 rounded-full bg-[#091836] px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-royal"
          >
            <Mail className="h-4 w-4" />
            <span>Get a Quote</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-deep lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-navy-deep/70 backdrop-blur-sm lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <div className="flex h-full w-[88%] max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <BrandLogo variant="dark" compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <ul className="space-y-1">
                {visibleNavMenus.map((item) => {
                  if (item.type === "mega") {
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 font-heading text-sm font-semibold text-navy-deep hover:bg-surface-light"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              mobileServicesOpen ? "rotate-180 text-royal" : ""
                            }`}
                          />
                        </button>
                        {mobileServicesOpen && (
                          <div className="mt-1 space-y-2 rounded-2xl bg-surface-light p-3">
                            <Link
                              to="/services"
                              className="block rounded-lg bg-white px-3 py-2 text-xs font-bold text-royal shadow-sm"
                            >
                              View All {cms.services.length} Services →
                            </Link>
                            {cms.serviceCategories.map((cat) => {
                              const Icon = CATEGORY_ICONS[cat.id] || Layers;
                              const isOpen = openMobileCat === cat.id;
                              const catServices = cms.services.filter(
                                (s) => s.categoryId === cat.id
                              );
                              return (
                                <div
                                  key={cat.id}
                                  className="overflow-hidden rounded-xl border border-slate-200/70 bg-white"
                                >
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenMobileCat(isOpen ? "" : cat.id)
                                    }
                                    className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wide text-navy-deep"
                                  >
                                    <span className="inline-flex items-center gap-2">
                                      <Icon className="h-3.5 w-3.5 text-royal" />
                                      {cat.name}
                                    </span>
                                    <ChevronDown
                                      className={`h-3.5 w-3.5 transition-transform ${
                                        isOpen ? "rotate-180 text-royal" : ""
                                      }`}
                                    />
                                  </button>
                                  {isOpen && (
                                    <ul className="space-y-1 border-t border-slate-100 px-3 py-2">
                                      {catServices.map((srv) => (
                                        <li key={srv.slug}>
                                          <Link
                                            to={`/services/${srv.slug}`}
                                            className="flex items-center gap-1.5 py-1 text-xs font-medium text-slate-600 hover:text-royal"
                                          >
                                            <ChevronRight className="h-3 w-3 shrink-0 text-slate-400" />
                                            <span>{srv.title}</span>
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.id}>
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        className="block rounded-xl px-3 py-2.5 font-heading text-sm font-semibold text-navy-deep hover:bg-surface-light"
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-3 border-t border-slate-100 p-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="w-full rounded-full bg-[#091836] px-5 py-3 text-sm font-semibold text-white hover:bg-royal"
              >
                Get a Free Quote
              </button>
              <a
                href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-amberBrand-soft px-5 py-2.5 text-xs font-bold text-navy-deep"
              >
                <Phone className="h-3.5 w-3.5 text-amberBrand-hover" />
                {COMPANY.contact.primaryPhone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}