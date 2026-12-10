import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  Facebook,
  Linkedin,
  Github,
  Instagram,
  Globe2,
  ArrowUpRight,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import TechMotionBackground from "./TechMotionBackground";
import { COMPANY } from "../data/company";
import { FOOTER_TOP_SERVICES } from "../data/services";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-gradient text-blue-100">
      {/* Same Moving AI, Data Science, Web, Android, Blog & Coding Background */}
      <TechMotionBackground variant="footer" />

      {/* Top Bold Client Base Countries Strip */}
      <div className="relative z-10 border-b border-white/10 bg-[#07153E]/85 backdrop-blur-sm">
        <div className="site-container flex flex-col items-start gap-2 py-5 sm:flex-row sm:items-center sm:gap-4">
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amberBrand">
            <Globe2 className="h-4 w-4" />
            Our Global Client Base
          </div>
          <p className="text-sm font-semibold leading-relaxed text-white">
            {COMPANY.clientCountries.join(" • ")}
          </p>
        </div>
      </div>

      {/* Main 4-Column Grid */}
      <div className="site-container relative z-10 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand + Short Bio + Social Icons */}
          <div className="lg:col-span-4">
            <Link to="/" className="group inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-blue-100/90">
              {COMPANY.shortBio}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  name: "Facebook",
                  href: COMPANY.socials.facebook,
                  Icon: Facebook,
                },
                {
                  name: "LinkedIn",
                  href: COMPANY.socials.linkedin,
                  Icon: Linkedin,
                },
                {
                  name: "GitHub",
                  href: COMPANY.socials.github,
                  Icon: Github,
                },
                {
                  name: "Instagram",
                  href: COMPANY.socials.instagram,
                  Icon: Instagram,
                },
              ].map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Digital Bhera on ${name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy-deep/60 text-blue-100 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-amberBrand hover:bg-amberBrand hover:text-navy-deep"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-base font-bold text-white">
              Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about-us" },
                { label: "Services", to: "/services" },
                { label: "Portfolio", to: "/portfolio" },
                { label: "Blog", to: "/blog" },
                { label: "Contact Us", to: "/contact-us" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 text-blue-100/90 transition-colors hover:text-amberBrand"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Top 5 Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-bold text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_TOP_SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    to={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-1 text-blue-100/90 transition-colors hover:text-amberBrand"
                  >
                    <span>{srv.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Get in Touch */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-base font-bold text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amberBrand" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${COMPANY.contact.primaryEmail}`}
                    className="block text-blue-100/90 hover:text-amberBrand"
                  >
                    {COMPANY.contact.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${COMPANY.contact.secondaryEmail}`}
                    className="block text-xs text-blue-200/80 hover:text-amberBrand"
                  >
                    {COMPANY.contact.secondaryEmail}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amberBrand" />
                <span className="leading-relaxed text-blue-100/90">
                  {COMPANY.address.full}
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amberBrand" />
                <div className="space-y-1">
                  <a
                    href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                    className="block font-medium text-white hover:text-amberBrand"
                  >
                    {COMPANY.contact.primaryPhone}
                  </a>
                  <a
                    href={`tel:${COMPANY.contact.secondaryPhoneRaw}`}
                    className="block text-blue-100/90 hover:text-amberBrand"
                  >
                    {COMPANY.contact.secondaryPhone}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#061236]/85 backdrop-blur-sm">
        <div className="site-container flex flex-col items-center justify-between gap-3 py-5 text-xs text-blue-200/85 sm:flex-row">
          <p>© 2026 {COMPANY.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link
              to="/terms-conditions"
              className="transition-colors hover:text-amberBrand"
            >
              Terms &amp; Conditions
            </Link>
            <span className="text-white/25">|</span>
            <Link
              to="/privacy-policy"
              className="transition-colors hover:text-amberBrand"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}