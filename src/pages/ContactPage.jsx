import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  Send,
  CheckCircle2,
  RefreshCw,
  User,
  MessageSquare,
  ShieldCheck,
  Headphones,
  Award,
  Heart,
  Terminal,
  Home,
  ChevronRight,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import TechMotionBackground from "../components/TechMotionBackground";
import { COMPANY, getWhatsAppUrl } from "../data/company";
import { useCms } from "../context/CmsContext";

const CAPTCHA_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CAPTCHA_COLORS = [
  "text-rose-500",
  "text-blue-600",
  "text-amber-500",
  "text-emerald-600",
];

function generateAlphaCaptcha() {
  return Array.from({ length: 4 }, () =>
    CAPTCHA_CHARS.charAt(Math.floor(Math.random() * CAPTCHA_CHARS.length))
  ).join("");
}

export default function ContactPage() {
  const { addEnquiry } = useCms();
  const [captchaCode, setCaptchaCode] = useState(() => generateAlphaCaptcha());
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    captchaInput: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const refreshCaptcha = () => {
    setCaptchaCode(generateAlphaCaptcha());
    setForm((prev) => ({ ...prev, captchaInput: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError("Please fill in your name, phone number, and email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setError(
        "Please include a brief project description or question (minimum 10 characters)."
      );
      return;
    }
    if (form.captchaInput.trim().toUpperCase() !== captchaCode) {
      setError("CAPTCHA does not match. Please enter the 4 characters shown.");
      return;
    }

    addEnquiry({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      source: "Contact Us Page",
    });

    setError("");
    setSubmitted(true);
  };

  const whatsappDirectUrl = getWhatsAppUrl(
    `Hello Digital Bhera! I just sent a message from digitalbhera.com.\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nProject: ${form.message}`
  );

  return (
    <>
      <SeoHead
        title="Contact Us — Get In Touch With Our Experts"
        description="Contact Digital Bhera in Bhera, Sargodha, Pakistan. Call +92 370 9106309, WhatsApp +92 339 0351536, or email info@digitalbhera.com."
        path="/contact-us"
      />

      {/* ================= 1. CENTERED DARK NAVY HERO BANNER ================= */}
      <section className="relative overflow-hidden bg-[#061326] py-16 text-center text-white sm:py-20">
        <TechMotionBackground variant="footer" />
        <div className="site-container relative z-10">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Contact Us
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
            <span className="font-semibold text-amberBrand">Contact Us</span>
          </nav>
        </div>
      </section>

      {/* ================= 2. GET IN TOUCH SPLIT CARD (EXACT REFERENCE MATCH) ================= */}
      <section className="bg-[#F8FAFC] py-16 lg:py-20">
        <div className="site-container max-w-5xl">
          {/* Centered Header */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-7 bg-[#F5A623]" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#D97706]">
                CONTACT US
              </span>
              <span className="h-[1.5px] w-7 bg-[#F5A623]" />
            </div>

            <h2 className="mt-3 font-heading text-3xl font-extrabold text-[#091836] sm:text-4xl">
              Get In Touch With Our Experts
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-[15px]">
              Have an idea, project, or need expert guidance for your software,
              web, or AI development? Reach out to our dedicated tech team for a
              free consultation and project estimation today.
            </p>
          </div>

          {/* Single Elevated White Split Card */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-elevated">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT COLUMN: Let's Talk Tech + 4 Pastel Contact Strips */}
              <div className="flex flex-col justify-between border-b border-slate-100 p-7 sm:p-9 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#091836] text-white shadow-sm">
                    <Terminal className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 font-heading text-2xl font-extrabold text-[#091836]">
                    Let&apos;s Talk Tech
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    Whether you need custom web application engineering, an
                    enterprise e-commerce store, AI/ML automation, or a scalable
                    mobile app, our team in Bhera is ready to bring your vision
                    to life.
                  </p>

                  {/* 4 Pastel Contact Strips */}
                  <div className="mt-6 space-y-3">
                    {/* 1. Location (Pale Yellow) */}
                    <a
                      href={COMPANY.address.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 rounded-2xl bg-[#FEF9E7] px-4 py-3.5 transition hover:brightness-[0.98]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F59E0B] text-white shadow-sm">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#B45309]">
                          Our Location
                        </p>
                        <p className="text-xs leading-snug text-slate-600">
                          Office No. 7, Outside Chak Wala Gate, Bhera, Sargodha
                        </p>
                      </div>
                    </a>

                    {/* 2. Call Directly (Pale Green) */}
                    <a
                      href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
                      className="flex items-center gap-3.5 rounded-2xl bg-[#EAFBF0] px-4 py-3.5 transition hover:brightness-[0.98]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-sm">
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#15803D]">
                          Call Directly
                        </p>
                        <p className="text-xs font-semibold text-slate-700">
                          {COMPANY.contact.primaryPhone}
                        </p>
                      </div>
                    </a>

                    {/* 3. WhatsApp Support (Pale Green) */}
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 rounded-2xl bg-[#EAFBF0] px-4 py-3.5 transition hover:brightness-[0.98]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-sm">
                        <MessageCircle className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#15803D]">
                          WhatsApp Support
                        </p>
                        <p className="text-xs font-semibold text-slate-700">
                          {COMPANY.contact.whatsappDisplay}
                        </p>
                      </div>
                    </a>

                    {/* 4. Email Enquiries (Pale Blue) */}
                    <a
                      href={`mailto:${COMPANY.contact.primaryEmail}`}
                      className="flex items-center gap-3.5 rounded-2xl bg-[#EAF3FF] px-4 py-3.5 transition hover:brightness-[0.98]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1D7AD8] text-white shadow-sm">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#1D4ED8]">
                          Email Enquiries
                        </p>
                        <p className="truncate text-xs font-semibold text-slate-700">
                          {COMPANY.contact.primaryEmail}
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Bottom Decorative Signature */}
                <div className="mt-8 border-t border-slate-100 pt-5 text-center">
                  <div className="mx-auto mb-1 flex items-center justify-center gap-2">
                    <span className="h-[1px] w-6 bg-amberBrand/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amberBrand" />
                    <span className="h-[1px] w-6 bg-amberBrand/60" />
                  </div>
                  <p className="font-script text-xl font-bold text-[#091836]">
                    Your Vision, Our Technology
                  </p>
                </div>
              </div>

              {/* RIGHT COLUMN: Send Us a Message Form + Alphanumeric CAPTCHA + 4 Trust Icons */}
              <div className="p-7 sm:p-9 lg:col-span-7">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#091836] text-white shadow-sm">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-extrabold text-[#091836]">
                      Send Us a Message
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Fill out the form below and we&apos;ll respond with a
                      tailored plan within 24 hours.
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-7 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h4 className="mt-4 font-heading text-xl font-bold text-[#091836]">
                      Message Sent Successfully!
                    </h4>
                    <p className="mt-2 text-sm text-slate-600">
                      Thank you,{" "}
                      <strong className="text-[#091836]">{form.name}</strong>.
                      Your enquiry has been logged and our team will reply to{" "}
                      <strong>{form.email}</strong> within 24 hours.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#22C55E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#16A34A]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Copy on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setForm({
                            name: "",
                            phone: "",
                            email: "",
                            message: "",
                            captchaInput: "",
                          });
                          refreshCaptcha();
                        }}
                        className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-4"
                    noValidate
                  >
                    {error && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your Name*"
                          required
                          className="w-full rounded-xl border border-slate-200 bg-[#FAFBFC] py-3 pl-10 pr-4 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
                        />
                      </div>

                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="Your Phone*"
                          required
                          className="w-full rounded-xl border border-slate-200 bg-[#FAFBFC] py-3 pl-10 pr-4 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Your Email*"
                        required
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFC] py-3 pl-10 pr-4 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
                      />
                    </div>

                    <div className="relative">
                      <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Brief project description, timeline, budget, or questions*"
                        required
                        className="w-full rounded-xl border border-slate-200 bg-[#FAFBFC] py-3 pl-10 pr-4 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
                      />
                    </div>

                    {/* Alphanumeric CAPTCHA Row Matching Reference */}
                    <div>
                      <label className="mb-1.5 block text-xs font-bold text-[#091836]">
                        Enter CAPTCHA <span className="text-rose-500">*</span>
                      </label>
                      <div className="flex flex-wrap items-center gap-3">
                        <div
                          aria-label="Captcha code"
                          className="flex select-none items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 font-mono text-lg font-extrabold tracking-widest shadow-inner"
                        >
                          {captchaCode.split("").map((ch, idx) => (
                            <span
                              key={`${ch}-${idx}`}
                              className={`${
                                CAPTCHA_COLORS[idx % CAPTCHA_COLORS.length]
                              } inline-block ${
                                idx % 2 === 0 ? "-rotate-6" : "rotate-6"
                              }`}
                            >
                              {ch}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={refreshCaptcha}
                          title="Refresh CAPTCHA"
                          aria-label="Refresh CAPTCHA"
                          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#091836] text-white transition hover:bg-royal"
                        >
                          <RefreshCw className="h-4 w-4" />
                        </button>

                        <input
                          type="text"
                          name="captchaInput"
                          maxLength={4}
                          value={form.captchaInput}
                          onChange={handleChange}
                          placeholder="ENTER CAPTCHA"
                          required
                          className="min-w-[150px] flex-1 rounded-xl border border-slate-200 bg-[#FAFBFC] px-4 py-2.5 text-sm font-semibold uppercase tracking-widest text-[#091836] outline-none focus:border-royal focus:bg-white"
                        />
                      </div>
                    </div>

                    {/* Signature Navy-to-Amber Gradient Submit Button */}
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#091836] via-[#1B3358] to-[#E58E3C] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message →</span>
                    </button>
                  </form>
                )}

                {/* Bottom 4 Mini Trust Indicators */}
                <div className="mt-7 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 text-center sm:grid-cols-4">
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      100% NDA Security
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                      <Headphones className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      24/7 Tech Support
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                      <Award className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      6+ Years Legacy
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                      <Heart className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      100% Client Satisfaction
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}