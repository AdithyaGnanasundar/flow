import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 24px 80px -36px rgba(77, 166, 255, 0.52)",
        lift: "0 32px 100px -44px rgba(15, 23, 42, 0.28)",
      },
      colors: {
        brand: "#4DA6FF",
        "brand-strong": "#227AE8",
        "brand-soft": "#DCEEFF",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(148, 163, 184, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.15) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;

