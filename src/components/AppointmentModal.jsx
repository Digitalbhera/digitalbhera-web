import React, { useEffect, useState } from "react";
import { X, Calendar, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "../data/company";

const TIME_SLOTS = [
  "10:00 AM PKT",
  "11:30 AM PKT",
  "02:00 PM PKT",
  "04:00 PM PKT",
  "06:00 PM PKT",
  "08:00 PM PKT",
];

export default function AppointmentModal({
  isOpen,
  onClose,
  defaultTopic = "Website / Software Consultation",
}) {
  const todayIso = new Date().toISOString().split("T")[0];
  const [form, setForm] = useState({
    date: todayIso,
    slot: TIME_SLOTS[1],
    name: "",
    contact: "",
    topic: defaultTopic,
  });
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (defaultTopic) {
      setForm((prev) => ({ ...prev, topic: defaultTopic }));
    }
  }, [defaultTopic]);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.date || !form.slot || !form.name.trim() || !form.contact.trim()) {
      setError("Please select a date, time slot, your name, and phone/email.");
      return;
    }
    setError("");
    setBooked(true);
  };

  const resetAndClose = () => {
    setBooked(false);
    setError("");
    onClose();
  };

  const confirmWhatsApp = getWhatsAppUrl(
    `Hello Digital Bhera! I booked an appointment.\nName: ${form.name}\nDate: ${form.date}\nTime: ${form.slot}\nContact: ${form.contact}\nTopic: ${form.topic}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Header Banner */}
        <div className="bg-navy-gradient px-7 py-6 text-white">
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close appointment modal"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amberBrand">
            <Calendar className="h-3.5 w-3.5" />
            Free 30-Minute Discovery Call
          </div>
          <h2
            id="appointment-modal-title"
            className="mt-3 font-heading text-2xl font-bold"
          >
            Schedule an Appointment
          </h2>
          <p className="mt-1 text-xs text-blue-100/85">
            Speak directly with a Digital Bhera technical architect via Zoom, Google Meet, or Phone.
          </p>
        </div>

        {/* Body */}
        <div className="p-7">
          {booked ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="mt-4 font-heading text-xl font-bold text-navy-deep">
                Appointment Confirmed!
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                We have reserved{" "}
                <span className="font-semibold text-navy-deep">{form.date}</span>{" "}
                at{" "}
                <span className="font-semibold text-royal">{form.slot}</span>{" "}
                for <span className="font-semibold">{form.name}</span>.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={confirmWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Confirm via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Select Preferred Date *
                </label>
                <input
                  type="date"
                  min={todayIso}
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none focus:border-royal focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-royal" />
                  Choose Time Slot *
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {TIME_SLOTS.map((slot) => {
                    const active = form.slot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setForm({ ...form, slot })}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          active
                            ? "border-royal bg-royal text-white shadow-sm"
                            : "border-slate-200 bg-surface-light text-slate-700 hover:border-royal/40"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none focus:border-royal focus:bg-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Phone or Email *
                  </label>
                  <input
                    type="text"
                    value={form.contact}
                    onChange={(e) =>
                      setForm({ ...form, contact: e.target.value })
                    }
                    placeholder="+92 3XX... or email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none focus:border-royal focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Project Topic
                </label>
                <input
                  type="text"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  placeholder="e.g. E-commerce Store, Mobile App, AI Chatbot"
                  className="w-full rounded-xl border border-slate-200 bg-surface-light px-3.5 py-2.5 text-sm text-navy-deep outline-none focus:border-royal focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-amberBrand px-6 py-3.5 text-sm font-bold text-navy-deep shadow-md transition hover:bg-amberBrand-hover hover:text-white"
              >
                Confirm Appointment
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}