import type { Config } from "tailwindcss";

// Forest & Gold palette. Use ONLY these colours across the site.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          bg: "#0F1A16", // page background
          card: "#1B2A24", // cards, tags, photo box
          border: "#24372F", // card borders, dividers
          text: "#E8EDE9", // main text
          muted: "#8FA39A", // secondary text
        },
        gold: {
          DEFAULT: "#D4B26A", // the only accent
          dim: "#D4B26A33", // gold borders / glow at low opacity
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
};

export default config;
