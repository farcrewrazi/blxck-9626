import type { ThemeId } from "@/game/types";

export type ThemeTokens = {
  "--bg-base": string;
  "--bg-glow-cyan": string;
  "--bg-glow-magenta": string;
  "--bg-glow-purple": string;
  "--panel-bg": string;
  "--panel-border": string;
  "--panel-title": string;
  "--text-hi": string;
  "--text-mid": string;
  "--text-low": string;
  "--accent": string;
  "--accent-glow": string;
  "--board-bg": string;
  "--board-border": string;
  "--grid-line": string;
};

export const THEME_TOKENS: Record<ThemeId, ThemeTokens> = {
  "arcade-96": {
    "--bg-base": "#05070f",
    "--bg-glow-cyan": "rgba(34, 211, 238, 0.07)",
    "--bg-glow-magenta": "rgba(255, 79, 216, 0.055)",
    "--bg-glow-purple": "rgba(168, 85, 247, 0.05)",
    "--panel-bg": "rgba(10, 17, 34, 0.5)",
    "--panel-border": "rgba(94, 130, 195, 0.12)",
    "--panel-title": "rgba(148, 177, 222, 0.5)",
    "--text-hi": "#eaf2ff",
    "--text-mid": "#9db1d1",
    "--text-low": "#5a6c8f",
    "--accent": "#22d3ee",
    "--accent-glow": "rgba(34, 211, 238, 0.35)",
    "--board-bg": "#060b16",
    "--board-border": "rgba(34, 211, 238, 0.3)",
    "--grid-line": "rgba(94, 130, 195, 0.045)",
  },
  "cyber-2026": {
    "--bg-base": "#03050a",
    "--bg-glow-cyan": "rgba(147, 197, 253, 0.05)",
    "--bg-glow-magenta": "rgba(196, 181, 253, 0.04)",
    "--bg-glow-purple": "rgba(96, 165, 250, 0.04)",
    "--panel-bg": "rgba(8, 14, 26, 0.55)",
    "--panel-border": "rgba(147, 197, 253, 0.1)",
    "--panel-title": "rgba(147, 197, 253, 0.45)",
    "--text-hi": "#f0f6ff",
    "--text-mid": "#a3b8d8",
    "--text-low": "#5c7396",
    "--accent": "#93c5fd",
    "--accent-glow": "rgba(147, 197, 253, 0.3)",
    "--board-bg": "#050a14",
    "--board-border": "rgba(147, 197, 253, 0.25)",
    "--grid-line": "rgba(147, 197, 253, 0.04)",
  },
  gameboy: {
    "--bg-base": "#8bac0f",
    "--bg-glow-cyan": "rgba(15, 56, 15, 0.06)",
    "--bg-glow-magenta": "rgba(15, 56, 15, 0.04)",
    "--bg-glow-purple": "rgba(15, 56, 15, 0.04)",
    "--panel-bg": "rgba(139, 172, 15, 0.4)",
    "--panel-border": "rgba(15, 56, 15, 0.25)",
    "--panel-title": "rgba(15, 56, 15, 0.6)",
    "--text-hi": "#0f380f",
    "--text-mid": "#306230",
    "--text-low": "#4a7a2a",
    "--accent": "#0f380f",
    "--accent-glow": "rgba(15, 56, 15, 0.3)",
    "--board-bg": "#9bbc0f",
    "--board-border": "rgba(15, 56, 15, 0.4)",
    "--grid-line": "rgba(15, 56, 15, 0.1)",
  },
  "midnight-rave": {
    "--bg-base": "#000000",
    "--bg-glow-cyan": "rgba(0, 255, 245, 0.05)",
    "--bg-glow-magenta": "rgba(255, 0, 229, 0.05)",
    "--bg-glow-purple": "rgba(234, 255, 0, 0.04)",
    "--panel-bg": "rgba(10, 10, 4, 0.6)",
    "--panel-border": "rgba(234, 255, 0, 0.12)",
    "--panel-title": "rgba(234, 255, 0, 0.5)",
    "--text-hi": "#f5ffe0",
    "--text-mid": "#b8c8a0",
    "--text-low": "#6a7a55",
    "--accent": "#eaff00",
    "--accent-glow": "rgba(234, 255, 0, 0.28)",
    "--board-bg": "#050505",
    "--board-border": "rgba(234, 255, 0, 0.25)",
    "--grid-line": "rgba(234, 255, 0, 0.04)",
  },
  win95: {
    "--bg-base": "#008080",
    "--bg-glow-cyan": "rgba(0, 128, 128, 0.08)",
    "--bg-glow-magenta": "rgba(0, 128, 128, 0.05)",
    "--bg-glow-purple": "rgba(0, 128, 128, 0.05)",
    "--panel-bg": "rgba(192, 192, 192, 0.95)",
    "--panel-border": "rgba(0, 0, 0, 0.4)",
    "--panel-title": "rgba(0, 0, 128, 0.8)",
    "--text-hi": "#000000",
    "--text-mid": "#404040",
    "--text-low": "#808080",
    "--accent": "#1084d0",
    "--accent-glow": "rgba(16, 132, 208, 0.3)",
    "--board-bg": "#008080",
    "--board-border": "rgba(0, 0, 0, 0.5)",
    "--grid-line": "rgba(0, 40, 40, 0.2)",
  },
};

export function applyThemeTokens(themeId: ThemeId): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const tokens = THEME_TOKENS[themeId];
  root.dataset.theme = themeId;
  for (const [key, value] of Object.entries(tokens)) {
    root.style.setProperty(key, value);
  }
}
