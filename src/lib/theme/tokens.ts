import type { ThemeId } from "@/game/types";

export type ThemeTokens = {
  "--font-ui": string;
  "--bg-base": string;
  "--bg-glow-cyan": string;
  "--bg-glow-magenta": string;
  "--bg-glow-purple": string;
  "--bg-grid": string;
  "--panel-bg": string;
  "--panel-border": string;
  "--panel-title": string;
  "--text-hi": string;
  "--text-mid": string;
  "--text-low": string;
  "--accent": string;
  "--accent-2": string;
  "--accent-3": string;
  "--accent-4": string;
  "--accent-glow": string;
  "--accent-2-glow": string;
  "--accent-3-glow": string;
  "--accent-4-glow": string;
  "--accent-soft": string;
  "--accent-border": string;
  "--on-accent": string;
  "--board-bg": string;
  "--board-border": string;
  "--board-shadow": string;
  "--board-corner": string;
  "--board-halo": string;
  "--radius-board": string;
  "--radius-panel": string;
  "--grid-line": string;
  "--hud-inset": string;
  "--hud-inset-border": string;
  "--well": string;
  "--flash-clear-edge": string;
  "--flash-clear-core": string;
  "--flash-tetris-edge": string;
  "--flash-tetris-core": string;
  "--flash-tetris-wash": string;
  "--danger": string;
  "--danger-glow": string;
  "--danger-soft": string;
  "--danger-border": string;
  "--scrim": string;
  "--scrollbar-thumb": string;
};

const FONT_UI_DEFAULT = "'Space Grotesk', sans-serif";
const FONT_UI_WIN95 = "Tahoma, 'MS Sans Serif', 'Segoe UI', system-ui, sans-serif";

export const THEME_TOKENS: Record<ThemeId, ThemeTokens> = {
  "arcade-96": {
    "--font-ui": FONT_UI_DEFAULT,
    "--bg-base": "#05070f",
    "--bg-glow-cyan": "rgba(34, 211, 238, 0.07)",
    "--bg-glow-magenta": "rgba(255, 79, 216, 0.055)",
    "--bg-glow-purple": "rgba(168, 85, 247, 0.05)",
    "--bg-grid": "rgba(94, 130, 195, 0.05)",
    "--panel-bg": "rgba(10, 17, 34, 0.5)",
    "--panel-border": "rgba(94, 130, 195, 0.12)",
    "--panel-title": "rgba(148, 177, 222, 0.5)",
    "--text-hi": "#eaf2ff",
    "--text-mid": "#9db1d1",
    "--text-low": "#5a6c8f",
    "--accent": "#22d3ee",
    "--accent-2": "#ff4fd8",
    "--accent-3": "#fbbf24",
    "--accent-4": "#4ade80",
    "--accent-glow": "rgba(34, 211, 238, 0.35)",
    "--accent-2-glow": "rgba(255, 79, 216, 0.35)",
    "--accent-3-glow": "rgba(251, 191, 36, 0.35)",
    "--accent-4-glow": "rgba(74, 222, 128, 0.35)",
    "--accent-soft": "rgba(34, 211, 238, 0.1)",
    "--accent-border": "rgba(34, 211, 238, 0.6)",
    "--on-accent": "#05070f",
    "--board-bg": "#060b16",
    "--board-border": "rgba(34, 211, 238, 0.3)",
    "--board-shadow":
      "0 0 0 1px rgba(34, 211, 238, 0.3), 0 0 24px rgba(34, 211, 238, 0.14), 0 0 70px rgba(34, 211, 238, 0.08), 0 0 110px rgba(168, 85, 247, 0.05), 0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(34, 211, 238, 0.08), inset 0 0 30px rgba(0, 0, 0, 0.8)",
    "--board-corner": "rgba(34, 211, 238, 0.55)",
    "--board-halo": "rgba(34, 211, 238, 0.06)",
    "--radius-board": "8px",
    "--radius-panel": "10px",
    "--grid-line": "rgba(94, 130, 195, 0.045)",
    "--hud-inset": "rgba(0, 0, 0, 0.3)",
    "--hud-inset-border": "rgba(255, 255, 255, 0.05)",
    "--well": "rgba(255, 255, 255, 0.04)",
    "--flash-clear-edge": "rgba(34, 211, 238, 0.45)",
    "--flash-clear-core": "rgba(224, 242, 254, 0.65)",
    "--flash-tetris-edge": "rgba(255, 79, 216, 0.5)",
    "--flash-tetris-core": "rgba(255, 236, 250, 0.68)",
    "--flash-tetris-wash": "rgba(255, 79, 216, 0.08)",
    "--danger": "#f87171",
    "--danger-glow": "rgba(248, 113, 113, 0.35)",
    "--danger-soft": "rgba(248, 113, 113, 0.05)",
    "--danger-border": "rgba(248, 113, 113, 0.4)",
    "--scrim": "rgba(2, 4, 10, 0.84)",
    "--scrollbar-thumb": "#1b2740",
  },
  "cyber-2026": {
    "--font-ui": FONT_UI_DEFAULT,
    "--bg-base": "#03050a",
    "--bg-glow-cyan": "rgba(147, 197, 253, 0.05)",
    "--bg-glow-magenta": "rgba(196, 181, 253, 0.04)",
    "--bg-glow-purple": "rgba(96, 165, 250, 0.04)",
    "--bg-grid": "rgba(147, 197, 253, 0.045)",
    "--panel-bg": "rgba(8, 14, 26, 0.55)",
    "--panel-border": "rgba(147, 197, 253, 0.1)",
    "--panel-title": "rgba(147, 197, 253, 0.45)",
    "--text-hi": "#f0f6ff",
    "--text-mid": "#a3b8d8",
    "--text-low": "#5c7396",
    "--accent": "#93c5fd",
    "--accent-2": "#c4b5fd",
    "--accent-3": "#fcd34d",
    "--accent-4": "#6ee7b7",
    "--accent-glow": "rgba(147, 197, 253, 0.3)",
    "--accent-2-glow": "rgba(196, 181, 253, 0.3)",
    "--accent-3-glow": "rgba(252, 211, 77, 0.28)",
    "--accent-4-glow": "rgba(110, 231, 183, 0.28)",
    "--accent-soft": "rgba(147, 197, 253, 0.08)",
    "--accent-border": "rgba(147, 197, 253, 0.5)",
    "--on-accent": "#03050a",
    "--board-bg": "#050a14",
    "--board-border": "rgba(147, 197, 253, 0.25)",
    "--board-shadow":
      "0 0 0 1px rgba(147, 197, 253, 0.25), 0 0 30px rgba(147, 197, 253, 0.1), 0 24px 60px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(147, 197, 253, 0.06), inset 0 0 30px rgba(0, 0, 0, 0.75)",
    "--board-corner": "rgba(147, 197, 253, 0.45)",
    "--board-halo": "rgba(147, 197, 253, 0.05)",
    "--radius-board": "10px",
    "--radius-panel": "12px",
    "--grid-line": "rgba(147, 197, 253, 0.04)",
    "--hud-inset": "rgba(0, 0, 0, 0.28)",
    "--hud-inset-border": "rgba(147, 197, 253, 0.07)",
    "--well": "rgba(147, 197, 253, 0.04)",
    "--flash-clear-edge": "rgba(147, 197, 253, 0.4)",
    "--flash-clear-core": "rgba(240, 246, 255, 0.6)",
    "--flash-tetris-edge": "rgba(196, 181, 253, 0.5)",
    "--flash-tetris-core": "rgba(245, 240, 255, 0.66)",
    "--flash-tetris-wash": "rgba(196, 181, 253, 0.08)",
    "--danger": "#fda4af",
    "--danger-glow": "rgba(253, 164, 175, 0.3)",
    "--danger-soft": "rgba(253, 164, 175, 0.05)",
    "--danger-border": "rgba(253, 164, 175, 0.35)",
    "--scrim": "rgba(3, 5, 10, 0.82)",
    "--scrollbar-thumb": "#16233b",
  },
  gameboy: {
    "--font-ui": FONT_UI_DEFAULT,
    "--bg-base": "#8bac0f",
    "--bg-glow-cyan": "rgba(15, 56, 15, 0.06)",
    "--bg-glow-magenta": "rgba(15, 56, 15, 0.04)",
    "--bg-glow-purple": "rgba(15, 56, 15, 0.04)",
    "--bg-grid": "rgba(15, 56, 15, 0.05)",
    "--panel-bg": "#86a70e",
    "--panel-border": "#306230",
    "--panel-title": "#306230",
    "--text-hi": "#0f380f",
    "--text-mid": "#306230",
    "--text-low": "#4a7a2a",
    "--accent": "#0f380f",
    "--accent-2": "#306230",
    "--accent-3": "#306230",
    "--accent-4": "#0f380f",
    "--accent-glow": "rgba(15, 56, 15, 0.3)",
    "--accent-2-glow": "rgba(48, 98, 48, 0.3)",
    "--accent-3-glow": "rgba(48, 98, 48, 0.3)",
    "--accent-4-glow": "rgba(15, 56, 15, 0.3)",
    "--accent-soft": "rgba(15, 56, 15, 0.1)",
    "--accent-border": "rgba(15, 56, 15, 0.55)",
    "--on-accent": "#9bbc0f",
    "--board-bg": "#9bbc0f",
    "--board-border": "#306230",
    "--board-shadow":
      "0 0 0 2px #306230, 0 4px 0 rgba(15, 56, 15, 0.35), inset 0 3px 8px rgba(15, 56, 15, 0.28)",
    "--board-corner": "rgba(15, 56, 15, 0.5)",
    "--board-halo": "rgba(15, 56, 15, 0.07)",
    "--radius-board": "4px",
    "--radius-panel": "3px",
    "--grid-line": "rgba(15, 56, 15, 0.16)",
    "--hud-inset": "rgba(15, 56, 15, 0.08)",
    "--hud-inset-border": "rgba(15, 56, 15, 0.3)",
    "--well": "rgba(15, 56, 15, 0.09)",
    "--flash-clear-edge": "rgba(15, 56, 15, 0.5)",
    "--flash-clear-core": "rgba(214, 240, 140, 0.8)",
    "--flash-tetris-edge": "rgba(15, 56, 15, 0.65)",
    "--flash-tetris-core": "rgba(230, 255, 170, 0.9)",
    "--flash-tetris-wash": "rgba(15, 56, 15, 0.12)",
    "--danger": "#0f380f",
    "--danger-glow": "rgba(15, 56, 15, 0.4)",
    "--danger-soft": "rgba(15, 56, 15, 0.08)",
    "--danger-border": "rgba(15, 56, 15, 0.5)",
    "--scrim": "rgba(15, 56, 15, 0.5)",
    "--scrollbar-thumb": "#306230",
  },
  "midnight-rave": {
    "--font-ui": FONT_UI_DEFAULT,
    "--bg-base": "#000000",
    "--bg-glow-cyan": "rgba(0, 255, 245, 0.05)",
    "--bg-glow-magenta": "rgba(255, 0, 229, 0.05)",
    "--bg-glow-purple": "rgba(234, 255, 0, 0.04)",
    "--bg-grid": "rgba(234, 255, 0, 0.04)",
    "--panel-bg": "rgba(10, 10, 4, 0.6)",
    "--panel-border": "rgba(234, 255, 0, 0.12)",
    "--panel-title": "rgba(234, 255, 0, 0.5)",
    "--text-hi": "#f5ffe0",
    "--text-mid": "#b8c8a0",
    "--text-low": "#6a7a55",
    "--accent": "#eaff00",
    "--accent-2": "#ff00e5",
    "--accent-3": "#ff9100",
    "--accent-4": "#00ff66",
    "--accent-glow": "rgba(234, 255, 0, 0.28)",
    "--accent-2-glow": "rgba(255, 0, 229, 0.32)",
    "--accent-3-glow": "rgba(255, 145, 0, 0.3)",
    "--accent-4-glow": "rgba(0, 255, 102, 0.3)",
    "--accent-soft": "rgba(234, 255, 0, 0.08)",
    "--accent-border": "rgba(234, 255, 0, 0.5)",
    "--on-accent": "#000000",
    "--board-bg": "#050505",
    "--board-border": "rgba(234, 255, 0, 0.25)",
    "--board-shadow":
      "0 0 0 1px rgba(234, 255, 0, 0.25), 0 0 30px rgba(234, 255, 0, 0.1), 0 0 80px rgba(255, 0, 229, 0.06), 0 20px 50px rgba(0, 0, 0, 0.6), inset 0 0 26px rgba(0, 0, 0, 0.85)",
    "--board-corner": "rgba(234, 255, 0, 0.5)",
    "--board-halo": "rgba(234, 255, 0, 0.05)",
    "--radius-board": "6px",
    "--radius-panel": "8px",
    "--grid-line": "rgba(234, 255, 0, 0.04)",
    "--hud-inset": "rgba(0, 0, 0, 0.4)",
    "--hud-inset-border": "rgba(234, 255, 0, 0.08)",
    "--well": "rgba(234, 255, 0, 0.04)",
    "--flash-clear-edge": "rgba(234, 255, 0, 0.5)",
    "--flash-clear-core": "rgba(250, 255, 200, 0.7)",
    "--flash-tetris-edge": "rgba(255, 0, 229, 0.55)",
    "--flash-tetris-core": "rgba(255, 220, 250, 0.7)",
    "--flash-tetris-wash": "rgba(255, 0, 229, 0.1)",
    "--danger": "#ff3d00",
    "--danger-glow": "rgba(255, 61, 0, 0.35)",
    "--danger-soft": "rgba(255, 61, 0, 0.06)",
    "--danger-border": "rgba(255, 61, 0, 0.4)",
    "--scrim": "rgba(0, 0, 0, 0.86)",
    "--scrollbar-thumb": "#1c1c08",
  },
  win95: {
    "--font-ui": FONT_UI_WIN95,
    "--bg-base": "#008080",
    "--bg-glow-cyan": "rgba(0, 128, 128, 0.08)",
    "--bg-glow-magenta": "rgba(0, 128, 128, 0.05)",
    "--bg-glow-purple": "rgba(0, 128, 128, 0.05)",
    "--bg-grid": "transparent",
    "--panel-bg": "#c0c0c0",
    "--panel-border": "#808080",
    "--panel-title": "#000080",
    "--text-hi": "#000000",
    "--text-mid": "#404040",
    "--text-low": "#6f6f6f",
    "--accent": "#000080",
    "--accent-2": "#1084d0",
    "--accent-3": "#8a6d00",
    "--accent-4": "#008000",
    "--accent-glow": "rgba(0, 0, 128, 0.2)",
    "--accent-2-glow": "rgba(16, 132, 208, 0.25)",
    "--accent-3-glow": "rgba(138, 109, 0, 0.22)",
    "--accent-4-glow": "rgba(0, 128, 0, 0.22)",
    "--accent-soft": "rgba(0, 0, 128, 0.08)",
    "--accent-border": "rgba(0, 0, 128, 0.55)",
    "--on-accent": "#ffffff",
    "--board-bg": "#006c6c",
    "--board-border": "#404040",
    "--board-shadow":
      "inset 2px 2px 0 rgba(0, 0, 0, 0.45), inset -2px -2px 0 rgba(255, 255, 255, 0.35), 0 0 0 2px #c0c0c0, 0 0 0 3px rgba(0, 0, 0, 0.35), 4px 6px 0 rgba(0, 0, 0, 0.25)",
    "--board-corner": "transparent",
    "--board-halo": "transparent",
    "--radius-board": "0px",
    "--radius-panel": "0px",
    "--grid-line": "rgba(0, 40, 40, 0.28)",
    "--hud-inset": "#c0c0c0",
    "--hud-inset-border": "#808080",
    "--well": "#ffffff",
    "--flash-clear-edge": "rgba(0, 0, 128, 0.45)",
    "--flash-clear-core": "rgba(255, 255, 255, 0.78)",
    "--flash-tetris-edge": "rgba(0, 0, 128, 0.6)",
    "--flash-tetris-core": "rgba(255, 255, 255, 0.88)",
    "--flash-tetris-wash": "rgba(0, 0, 128, 0.12)",
    "--danger": "#cc0000",
    "--danger-glow": "rgba(204, 0, 0, 0.3)",
    "--danger-soft": "rgba(204, 0, 0, 0.06)",
    "--danger-border": "rgba(204, 0, 0, 0.5)",
    "--scrim": "rgba(0, 51, 51, 0.45)",
    "--scrollbar-thumb": "#c0c0c0",
  },
};

const STYLE_TAG_ID = "blxck-theme-tokens";

function injectTokenStyles(): void {
  if (document.getElementById(STYLE_TAG_ID)) return;
  const css = (Object.entries(THEME_TOKENS) as Array<[ThemeId, ThemeTokens]>)
    .map(([id, tokens]) => {
      const body = Object.entries(tokens)
        .map(([key, value]) => `${key}:${value};`)
        .join("");
      return `html[data-theme="${id}"]{${body}}`;
    })
    .join("");
  const style = document.createElement("style");
  style.id = STYLE_TAG_ID;
  style.textContent = css;
  document.head.appendChild(style);
}

export function applyThemeTokens(themeId: ThemeId): void {
  if (typeof document === "undefined") return;
  injectTokenStyles();
  document.documentElement.dataset.theme = themeId;
}
