import type { Config } from "tailwindcss";

export default {
  darkMode: "selector",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Custom blue palette (light → dark); 500 is the core brand blue.
        brand: {
          50: "#E6E6FF",
          100: "#B8B8FF",
          200: "#8A8AFF",
          300: "#5C5CFF",
          400: "#2E2EFF",
          500: "#0000FF",
          600: "#0000D1",
          700: "#0000A3",
          800: "#000075",
          900: "#000047",
          950: "#00001A",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
