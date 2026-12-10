import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { getWhatsAppUrl } from "../data/company";
import { useCms } from "../context/CmsContext";

export default function ServiceInlineForm({
  serviceTitle = "Software & Web Services",
  heading = "Get a Free Consultation",
  subheading = "Share a few details and a senior engineer will respond within 24 hours.",
  compact = false,
}) {
  const { addEnquiry } = useCms();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
    if (!form.message.trim() || form.message.trim().length < 8) {
      setError("Please add a brief note about what you want to build.");
      return;
    }

    addEnquiry({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: `[${serviceTitle}] ${form.message.trim()}`,
      source: `Service Page: ${serviceTitle}`,
    });

    setError("");
    setSent(true);
  };

  const whatsappUrl = getWhatsAppUrl(
    `Hi Digital Bhera! I'm interested in ${serviceTitle}.\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nDetails: ${form.message}`
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-elevated transition-shadow duration-300 hover:shadow-2xl">
      {/* Crisp Royal-to-Navy Header Bar */}
      <div className="bg-gradient-to-r from-[#0A1A4A] to-[#1D4ED8] px-6 py-5 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 font-heading text-sm font-extrabold text-amberBrand">
            DB
          </span>
          <div>
            <h3 className="font-heading text-lg font-bold leading-tight">
              {heading}
            </h3>
            <p className="mt-0.5 text-xs text-blue-100/90">{subheading}</p>
          </div>
        </div>
      </div>

      <div className={compact ? "p-5 sm:p-6" : "p-6 sm:p-7"}>
        {sent ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="mt-4 font-heading text-xl font-bold text-[#091836]">
              Request Received
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Thank you, <strong>{form.name}</strong>. Our specialist for{" "}
              <strong className="text-royal">{serviceTitle}</strong> will reach
              out to you shortly.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#16A34A]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp Now
              </a>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm({ name: "", phone: "", email: "", message: "" });
                }}
                className="rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Send Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name *"
                required
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
              />
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone / WhatsApp *"
                required
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
              />
            </div>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Work Email Address *"
              required
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
            />

            <textarea
              name="message"
              rows={compact ? 3 : 4}
              value={form.message}
              onChange={handleChange}
              placeholder={`Tell us about your ${serviceTitle.toLowerCase()} goals, timeline, or questions...`}
              required
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#091836] outline-none transition focus:border-royal focus:bg-white"
            />

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:from-[#1E40AF] hover:to-[#1D4ED8] hover:shadow-lg"
            >
              <Send className="h-4 w-4" />
              <span>Request Free Estimate</span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                100% Private &amp; NDA Safe
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-royal" />
                Replies within 24 hours
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}