import React, { useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Award,
  RefreshCw,
  Send,
  MessageCircle,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "../data/company";
import { SERVICES } from "../data/services";
import BrandLogo from "./BrandLogo";

function generateCaptcha() {
  const a = Math.floor(Math.random() * 8) + 2;
  const b = Math.floor(Math.random() * 8) + 1;
  return { a, b, answer: String(a + b) };
}

export default function QuoteModal({ isOpen, onClose, defaultService = "" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService || "Website Development",
    budget: "$500 - $1,500",
    message: "",
    captchaInput: "",
  });
  const [captcha, setCaptcha] = useState(() => generateCaptcha());
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill in your name, email address, and phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setError("Please share a brief overview of your project (at least 10 characters).");
      return;
    }
    if (form.captchaInput.trim() !== captcha.answer) {
      setError("Incorrect security answer. Please solve the simple math check.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError("");
    setCaptcha(generateCaptcha());
    setForm({
      name: "",
      email: "",
      phone: "",
      service: defaultService || "Website Development",
      budget: "$500 - $1,500",
      message: "",
      captchaInput: "",
    });
    onClose();
  };

  const whatsappSummaryUrl = getWhatsAppUrl(
    `Hello Digital Bhera! I just requested a quote.\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\nBudget: ${form.budget}\nProject: ${form.message}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-12">
        {/* Close Button */}
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close quote modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-navy-deep hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Dark Navy Panel (Matching Suhana Softech Split Panel) */}
        <div className="flex flex-col justify-between bg-navy-gradient p-7 text-white md:col-span-5 md:p-9">
          <div>
            <BrandLogo variant="light" compact />
            <h2
              id="quote-modal-title"
              className="mt-6 font-heading text-2xl font-bold leading-snug text-white"
            >
              Request a <span className="text-amberBrand">Free Quote</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/85">
              Share your project goals and our senior engineers will reply within
              24 hours with a tailored roadmap, timeline, and transparent estimate.
            </p>

            {/* 3 Check-Icon Perks */}
            <ul className="mt-7 space-y-4">
              {[
                "Free Technical Consultation",
                "Agile Delivery & Modern Tech",
                "Dedicated 24/7 Support",
              ].map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-sm font-medium text-white">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amberBrand" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bottom Trust Badges */}
          <div className="mt-8 grid grid-cols-3 gap-2 border-t border-white/15 pt-6 text-center">
            <div className="rounded-xl bg-white/10 p-2.5">
              <ShieldCheck className="mx-auto h-5 w-5 text-sky-300" />
              <span className="mt-1.5 block text-[11px] font-semibold leading-tight text-blue-100">
                100% Confidential
              </span>
            </div>
            <div className="rounded-xl bg-white/10 p-2.5">
              <Clock className="mx-auto h-5 w-5 text-amberBrand" />
              <span className="mt-1.5 block text-[11px] font-semibold leading-tight text-blue-100">
                24/7 Tech Support
              </span>
            </div>
            <div className="rounded-xl bg-white/10 p-2.5">
              <Award className="mx-auto h-5 w-5 text-emerald-300" />
              <span className="mt-1.5 block text-[11px] font-semibold leading-tight text-blue-100">
                6+ Yrs Experience
              </span>
            </div>
          </div>
        </div>

        {/* Right White Form Panel */}
        <div className="p-7 md:col-span-7 md:p-9">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-navy-deep">
                Enquiry Received!
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Thank you, <span className="font-semibold text-navy-deep">{form.name}</span>.
                Our technical lead will review your{" "}
                <span className="font-semibold text-royal">{form.service}</span>{" "}
                request and reply to <span className="font-semibold">{form.email}</span>{" "}
                shortly.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappSummaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send Summary on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <h3 className="font-heading text-xl font-bold text-navy-deep">
                  Tell Us About Your Project
                </h3>
                <p className="text-xs text-slate-500">
                  All fields marked with * are required.
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Ahmed Khan"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none transition focus:border-royal focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none transition focus:border-royal focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+92 300 0000000"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none transition focus:border-royal focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Expected Budget
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none transition focus:border-royal focus:bg-white"
                  >
                    {COMPANY.budgetOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Select Service
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none transition focus:border-royal focus:bg-white"
                >
                  {SERVICES.map((srv) => (
                    <option key={srv.slug} value={srv.title}>
                      {srv.title} ({srv.categoryLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Project Message *
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your website, app, marketing, or AI/ML goals..."
                  required
                  className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none transition focus:border-royal focus:bg-white"
                />
              </div>

              {/* Simple Math CAPTCHA Verification */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-surface-light px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-navy-deep">
                  <span>Security Check:</span>
                  <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-sm font-bold text-royal shadow-sm">
                    {captcha.a} + {captcha.b} = ?
                  </span>
                  <button
                    type="button"
                    onClick={() => setCaptcha(generateCaptcha())}
                    title="Refresh question"
                    className="rounded-lg p-1 text-slate-500 hover:bg-white hover:text-royal"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  name="captchaInput"
                  value={form.captchaInput}
                  onChange={handleChange}
                  placeholder="Answer"
                  required
                  className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-center text-sm font-semibold text-navy-deep outline-none focus:border-royal"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Send className="h-4 w-4" />
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}