import React from "react";
import { COMPANY } from "../data/company";

export default function BrandLogo({ variant = "dark", compact = false }) {
  const isLightText = variant === "light";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Bespoke geometric hexagonal 'B' circuit vector mark */}
      <svg
        width={compact ? 38 : 44}
        height={compact ? 38 : 44}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`dbLogoTile-${variant}`}
            x1="0"
            y1="0"
            x2="64"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0A1A4A" />
            <stop offset="100%" stopColor="#0B2A7A" />
          </linearGradient>
          <linearGradient
            id={`dbLogoHex-${variant}`}
            x1="10"
            y1="6"
            x2="54"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect
          width="64"
          height="64"
          rx="14"
          fill={`url(#dbLogoTile-${variant})`}
          stroke={isLightText ? "rgba(56,189,248,0.4)" : "rgba(37,99,235,0.22)"}
          strokeWidth="2"
        />
        <polygon
          points="32,6 54,19 54,45 32,58 10,45 10,19"
          stroke={`url(#dbLogoHex-${variant})`}
          strokeWidth="3"
          fill="rgba(37,99,235,0.16)"
          strokeLinejoin="round"
        />
        <path
          d="M23 19H35.5C39.6421 19 43 22.134 43 26C43 28.7 41.35 31.05 38.9 32.15C41.85 33.15 44 35.85 44 39C44 43.1421 40.4183 46.5 36 46.5H23V19Z"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <line
          x1="23"
          y1="32.5"
          x2="37.5"
          y2="32.5"
          stroke="#38BDF8"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="6" r="2.3" fill="#F59E0B" />
        <circle cx="54" cy="45" r="2.2" fill="#38BDF8" />
        <circle cx="10" cy="45" r="2.2" fill="#38BDF8" />
      </svg>

      <div className="leading-tight">
        <span
          className={`block font-heading font-extrabold tracking-tight ${
            compact ? "text-lg" : "text-xl"
          } ${isLightText ? "text-white" : "text-navy-deep"}`}
        >
          Digital <span className={isLightText ? "text-sky-400" : "text-royal"}>Bhera</span>
        </span>
        <span
          className={`block text-[11px] font-medium tracking-wide ${
            isLightText ? "text-blue-200/80" : "text-slate-500"
          }`}
        >
          {COMPANY.displayDomain}
        </span>
      </div>
    </div>
  );
}