"use client";

import type { GameConfig } from "@/game/types";
import {
  DIFFICULTY_LABELS,
  MODE_LABELS,
  SOUNDTRACK_LABELS,
  THEME_LABELS,
} from "@/lib/labels";

type StatusBarProps = {
  config: GameConfig;
};

function Dot() {
  return <span className="text-[color:var(--text-low)]" aria-hidden>•</span>;
}

function Equalizer() {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="animate-eq w-[2px] origin-bottom rounded-sm bg-[color:var(--accent-2)]"
          style={{ height: "100%", animationDelay: `${i * 0.17}s` }}
        />
      ))}
    </span>
  );
}

export function StatusBar({ config }: StatusBarProps) {
  return (
    <footer className="chrome-bar flex items-center justify-between gap-4 rounded-md border border-[color:var(--hud-inset-border)] bg-[color:var(--hud-inset)] px-3.5 py-2.5 text-[10px] tracking-hud text-[color:var(--text-low)]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 text-[color:var(--accent)]">
          {THEME_LABELS[config.theme].toUpperCase()}
        </span>
        <Dot />
        <span className="hidden truncate sm:inline">
          {MODE_LABELS[config.mode].toUpperCase()}
        </span>
        <span className="hidden sm:inline" aria-hidden>
          <Dot />
        </span>
        <span className="truncate">{DIFFICULTY_LABELS[config.difficulty].toUpperCase()}</span>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <Equalizer />
        <span className="text-[color:var(--accent-2)]">
          {SOUNDTRACK_LABELS[config.soundtrack].toUpperCase()}
        </span>
        <Dot />
        <span className="font-display animate-blink text-[8px] text-[color:var(--accent)]">
          CREDIT 1
        </span>
      </div>
    </footer>
  );
}
