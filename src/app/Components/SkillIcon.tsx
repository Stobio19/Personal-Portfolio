import React from "react";
import {
  siCplusplus,
  siCss,
  siDjango,
  siFigma,
  siGit,
  siHtml5,
  siJavascript,
  siJupyter,
  siOpenjdk,
  siPython,
  siReact,
  siSap,
  siTailwindcss,
} from "simple-icons";

type BrandIcon = { path: string; hex: string };

const brands: Record<string, BrandIcon> = {
  Python: siPython,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  React: siReact,
  Django: siDjango,
  "Tailwind CSS": siTailwindcss,
  Java: siOpenjdk,
  "C++": siCplusplus,
  "Jupyter Notebooks": siJupyter,
  Git: siGit,
  Figma: siFigma,
  SAP: siSap,
};

// Simple line icons for tools without a usable brand logo.
const generic: Record<string, { color: string; shape: React.ReactNode }> = {
  SQL: {
    color: "#4479A1",
    shape: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
  },
  Excel: {
    color: "#217346",
    shape: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M3 15h18M9 3v18" />
      </>
    ),
  },
  "Power BI": {
    color: "#E8B500",
    shape: <path d="M6 20v-7M12 20V5M18 20v-10" strokeWidth="3" />,
  },
  "Power Automate": {
    color: "#0066FF",
    shape: (
      <>
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <path d="M8.5 6H14a4 4 0 0 1 4 4v5.5" />
      </>
    ),
  },
  Dashboards: {
    color: "#8B5CF6",
    shape: (
      <>
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </>
    ),
  },
  "Data cleaning": {
    color: "#0EA5E9",
    shape: <path d="M3 4h18l-7 8v6l-4 2v-8z" />,
  },
};

// On hover the real brand color shows; very dark ones would vanish on the dark theme.
function isDark(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
}

export default function SkillIcon({ name }: { name: string }) {
  const brand = brands[name];
  const custom = generic[name];
  if (!brand && !custom) return null;

  const color = brand ? `#${brand.hex}` : custom.color;
  const className = `h-4 w-4 shrink-0 text-brand-500 transition-colors group-hover:text-[color:var(--brand)] dark:text-brand-200 ${isDark(color) ? "dark:group-hover:text-brand-50" : ""}`;
  const style = { "--brand": color } as React.CSSProperties;

  if (brand) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} style={style}>
        <path d={brand.path} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {custom.shape}
    </svg>
  );
}
