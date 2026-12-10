import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  Sparkles,
  X,
  Send,
  Calendar,
  FileText,
  Bot,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "../data/company";

const QUICK_PROMPTS = [
  "What services do you offer?",
  "Typical pricing & budget ranges?",
  "How long does a website take?",
  "Do you build AI/ML & LLM apps?",
];

function getBotReply(query) {
  const q = query.toLowerCase();
  if (q.includes("price") || q.includes("cost") || q.includes("budget")) {
    return "Our projects are tailored to scope: high-converting business websites typically start around $500–$1,500, E-commerce stores & custom web apps range from $1,500–$5,000, and enterprise SaaS or AI/ML platforms are scoped per milestone ($5,000+). Click 'Request Quote' below for an exact breakdown!";
  }
  if (q.includes("long") || q.includes("time") || q.includes("week")) {
    return "Corporate websites launch in 2–3 weeks, E-commerce stores in 3–5 weeks, and custom mobile apps or AI/ML systems ship in agile 2-week milestones over 6–12 weeks.";
  }
  if (q.includes("ai") || q.includes("ml") || q.includes("data") || q.includes("llm")) {
    return "Yes! Led by Dr. Suleman Qureshi and our AI engineering team, we build private RAG/LLM chatbots, predictive ML models, Power BI/Qlik dashboards, FinOps anomaly engines, and n8n/Python workflow automations.";
  }
  if (q.includes("service") || q.includes("offer") || q.includes("do")) {
    return "Digital Bhera covers 5 core pillars: Web Development (React, Next.js, Laravel, Shopify, WordPress, Magento), Digital Marketing & SEO, Web Design, Mobile Apps (React Native, Flutter, Android, iOS), and AI/ML & Data Analysis.";
  }
  if (q.includes("contact") || q.includes("call") || q.includes("address") || q.includes("location")) {
    return `You can reach us at ${COMPANY.contact.primaryPhone}, WhatsApp ${COMPANY.contact.whatsappDisplay}, or visit ${COMPANY.address.full}.`;
  }
  return "Thanks for asking! Our team at Digital Bhera builds custom websites, e-commerce stores, mobile apps, SEO campaigns, and production AI/ML solutions. Would you like to request a free quote, book a discovery call, or chat directly on WhatsApp?";
}

export default function FloatingActions({ onOpenQuote, onOpenAppointment }) {
  const [aiOpen, setAiOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! I'm the Digital Bhera AI Assistant. Ask me about our services, pricing ranges, timelines, or AI/ML solutions.",
    },
  ]);

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: clean },
      { sender: "bot", text: getBotReply(clean) },
    ]);
    setInput("");
  };

  return (
    <>
      {/* Bottom-Left Stacked Circular Buttons: Royal Blue Call + Bright Green WhatsApp */}
      <div className="fixed bottom-5 left-5 z-40 flex flex-col gap-3">
        <a
          href={`tel:${COMPANY.contact.primaryPhoneRaw}`}
          aria-label={`Call Digital Bhera at ${COMPANY.contact.primaryPhone}`}
          title={`Call ${COMPANY.contact.primaryPhone}`}
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-royal-bright text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-royal-hover sm:h-13 sm:w-13"
        >
          <Phone className="h-5 w-5" />
        </a>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Digital Bhera"
          title="Chat on WhatsApp"
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5d] sm:h-13 sm:w-13"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </div>

      {/* Bottom-Right Dark Navy "Ask AI" Pill Button + Interactive Popup Widget */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
        {aiOpen && (
          <div className="mb-3 flex h-[470px] w-[330px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:w-[365px]">
            {/* Widget Header */}
            <div className="flex items-center justify-between bg-navy-gradient px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-amberBrand">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-sm font-bold leading-tight">
                    Digital Bhera AI
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Online • Instant Answers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                aria-label="Close AI assistant"
                className="rounded-full p-1.5 text-blue-200 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Feed */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-surface-light p-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      msg.sender === "user"
                        ? "rounded-br-sm bg-royal text-white"
                        : "rounded-bl-sm border border-slate-200/80 bg-white text-slate-700 shadow-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Quick Prompts */}
              <div className="pt-1">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Quick Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="rounded-full border border-royal/25 bg-white px-3 py-1 text-[11px] font-medium text-royal transition hover:bg-royal hover:text-white"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Shortcuts */}
            <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-white px-3 py-2">
              <button
                type="button"
                onClick={() => {
                  setAiOpen(false);
                  onOpenQuote();
                }}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-royal-soft py-1.5 text-[11px] font-semibold text-royal hover:bg-royal hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                Free Quote
              </button>
              <button
                type="button"
                onClick={() => {
                  setAiOpen(false);
                  onOpenAppointment();
                }}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-amberBrand-soft py-1.5 text-[11px] font-semibold text-navy-deep hover:bg-amberBrand"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book Call
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-50 py-1.5 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services, timelines..."
                className="flex-1 rounded-full border border-slate-200 bg-surface-light px-3.5 py-2 text-xs text-navy-deep outline-none focus:border-royal focus:bg-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-deep text-white transition hover:bg-royal"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setAiOpen((prev) => !prev)}
          className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/30 bg-navy-deep px-5 py-3 text-sm font-semibold text-white shadow-elevated transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-mid"
        >
          <Sparkles className="h-4 w-4 text-amberBrand" />
          <span>{aiOpen ? "Close AI" : "Ask AI"}</span>
        </button>
      </div>
    </>
  );
}