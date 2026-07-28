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
          dark: "#05070f",
          navy: "#0a1122",
          panel: "#0c1424",
          line: "#1b2740",
          cyan: "#22d3ee",
          magenta: "#ff4fd8",
          purple: "#a855f7",
          green: "#4ade80",
          amber: "#fbbf24",
          red: "#f87171",
        },
      },
      borderRadius: {
        panel: "10px",
        cell: "2px",
      },
      boxShadow: {
        "glow-cyan": "0 0 14px rgba(34, 211, 238, 0.12), 0 0 2px rgba(34, 211, 238, 0.35)",
        "glow-cyan-strong": "0 0 30px rgba(34, 211, 238, 0.28), 0 0 5px rgba(34, 211, 238, 0.55)",
        "glow-magenta": "0 0 14px rgba(255, 79, 216, 0.12), 0 0 2px rgba(255, 79, 216, 0.35)",
        "glow-green": "0 0 12px rgba(74, 222, 128, 0.14), 0 0 2px rgba(74, 222, 128, 0.4)",
        "glow-amber": "0 0 12px rgba(251, 191, 36, 0.14), 0 0 2px rgba(251, 191, 36, 0.4)",
        "glow-purple": "0 0 12px rgba(168, 85, 247, 0.14), 0 0 2px rgba(168, 85, 247, 0.4)",
        "glow-red": "0 0 16px rgba(248, 113, 113, 0.2), 0 0 3px rgba(248, 113, 113, 0.45)",
        panel:
          "inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 22px rgba(2, 6, 16, 0.5), 0 6px 18px rgba(0, 0, 0, 0.26)",
        board:
          "0 0 0 1px rgba(34, 211, 238, 0.3), 0 0 24px rgba(34, 211, 238, 0.14), 0 0 70px rgba(34, 211, 238, 0.08), 0 0 110px rgba(168, 85, 247, 0.05), 0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(34, 211, 238, 0.08), inset 0 0 30px rgba(0, 0, 0, 0.8)",
        key: "inset 0 -2px 0 rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      },
      letterSpacing: {
        hud: "0.22em",
        arcade: "0.08em",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.82", filter: "brightness(1.35)" },
        },
        "soft-breathe": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.04)" },
        },
        blink: {
          "0%, 55%": { opacity: "1" },
          "56%, 100%": { opacity: "0" },
        },
        "row-flash": {
          "0%": { opacity: "0", transform: "scaleX(0.72)" },
          "16%": { opacity: "0.85", transform: "scaleX(1)" },
          "100%": { opacity: "0", transform: "scaleX(1)" },
        },
        "lock-shake": {
          "0%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(-2px, 1px)" },
          "50%": { transform: "translate(2px, -1px)" },
          "75%": { transform: "translate(-1px, 0)" },
          "100%": { transform: "translate(0, 0)" },
        },
        "callout-rise": {
          "0%": { opacity: "0", transform: "translateY(10px) scale(0.9)" },
          "18%": { opacity: "1", transform: "translateY(0) scale(1.06)" },
          "30%": { transform: "translateY(0) scale(1)" },
          "75%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateY(-14px) scale(1)" },
        },
        "level-banner": {
          "0%": { opacity: "0", transform: "scale(1.3)", filter: "blur(6px)" },
          "22%": { opacity: "1", transform: "scale(1)", filter: "blur(0px)" },
          "78%": { opacity: "1" },
          "100%": { opacity: "0", transform: "scale(0.96)" },
        },
        eq: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
        "grid-drift": {
          "0%": { backgroundPosition: "0px 0px" },
          "100%": { backgroundPosition: "0px 44px" },
        },
        "danger-pulse": {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "0.7" },
        },
        "modal-in": {
          "0%": { opacity: "0", transform: "translateY(14px) scale(0.97)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "score-pop": {
          "0%": { transform: "scale(1)", filter: "brightness(1)" },
          "40%": { transform: "scale(1.05)", filter: "brightness(1.6)" },
          "100%": { transform: "scale(1)", filter: "brightness(1)" },
        },
        "lock-pulse": {
          "0%": { opacity: "0.55" },
          "100%": { opacity: "0" },
        },
        "drop-trail": {
          "0%": { opacity: "0.55", transform: "scaleY(0.7)" },
          "100%": { opacity: "0", transform: "scaleY(1)" },
        },
        "board-pulse": {
          "0%": { opacity: "0" },
          "28%": { opacity: "0.9" },
          "100%": { opacity: "0" },
        },
        "particle-rise": {
          "0%": { transform: "translate3d(0, 0, 0)", opacity: "0" },
          "12%": { opacity: "0.7" },
          "82%": { opacity: "0.5" },
          "100%": { transform: "translate3d(6px, -46vh, 0)", opacity: "0" },
        },
        "bg-drift": {
          "0%": { transform: "translate3d(-2%, -1%, 0) scale(1)" },
          "100%": { transform: "translate3d(2%, 1.5%, 0) scale(1.06)" },
        },
        "scanline-shimmer": {
          "0%, 100%": { opacity: "0.34" },
          "50%": { opacity: "0.52" },
        },
        "hero-fall": {
          "0%": { transform: "translate3d(0, -18vh, 0) rotate(0deg)" },
          "100%": {
            transform:
              "translate3d(var(--fall-drift, 0px), 118vh, 0) rotate(var(--fall-spin, 0deg))",
          },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "reel-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "coin-blink": {
          "0%, 58%": { opacity: "1" },
          "59%, 100%": { opacity: "0.12" },
        },
        "title-hum": {
          "0%, 100%": { textShadow: "3px 0 0 rgba(255, 79, 216, 0.5), -3px 0 0 rgba(34, 211, 238, 0.5), 0 0 26px rgba(34, 211, 238, 0.3)" },
          "50%": { textShadow: "4px 0 0 rgba(255, 79, 216, 0.65), -4px 0 0 rgba(34, 211, 238, 0.65), 0 0 40px rgba(34, 211, 238, 0.45)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 1.1s ease-in-out infinite",
        "soft-breathe": "soft-breathe 5s ease-in-out infinite",
        blink: "blink 1.1s step-end infinite",
        "row-flash": "row-flash 0.32s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "lock-shake": "lock-shake 0.18s ease-out",
        "callout-rise": "callout-rise 1s ease-out forwards",
        "level-banner": "level-banner 1.4s ease-out forwards",
        eq: "eq 0.9s ease-in-out infinite",
        "grid-drift": "grid-drift 3.5s linear infinite",
        "danger-pulse": "danger-pulse 1s ease-in-out infinite",
        "modal-in": "modal-in 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fade-in 0.25s ease-out forwards",
        "score-pop": "score-pop 0.3s ease-out",
        "lock-pulse": "lock-pulse 0.18s ease-out forwards",
        "drop-trail": "drop-trail 0.22s ease-out forwards",
        "board-pulse": "board-pulse 0.65s ease-out forwards",
        "particle-rise": "particle-rise 22s linear infinite",
        "bg-drift": "bg-drift 46s ease-in-out infinite alternate",
        "scanline-shimmer": "scanline-shimmer 9s ease-in-out infinite",
        "hero-fall": "hero-fall var(--fall-duration, 16s) linear infinite",
        marquee: "marquee var(--marquee-duration, 38s) linear infinite",
        "reel-spin": "reel-spin 2.6s linear infinite",
        "coin-blink": "coin-blink 1.5s step-end infinite",
        "title-hum": "title-hum 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
