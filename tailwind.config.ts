import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "monospace"],
        ui: ["var(--font-ui)", "sans-serif"],
      },
      colors: {
        arcade: {
          purple: "#a855f7",
          cyan: "#22d3ee",
          green: "#4ade80",
          dark: "#0a0a0f",
        },
      },
    },
  },
  plugins: [],
};

export default config;
