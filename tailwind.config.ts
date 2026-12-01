import type { Config } from "tailwindcss";

export default {
  darkMode: "selector",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Primary: a calm royal blue. 600 is the main accent on light, 400 on dark.
        brand: {
          50: "#EFF4FF",
          100: "#DBE6FE",
          200: "#BFD3FE",
          300: "#93B4FD",
          400: "#6090FA",
          500: "#3B6EF6",
          600: "#2550EB",
          700: "#1D3FD8",
          800: "#1E36AF",
          900: "#1E338A",
          950: "#172254",
        },
        // Deep navy surface for the dark theme. Neutrals use Tailwind's cool slate.
        ink: "#0B1020",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
