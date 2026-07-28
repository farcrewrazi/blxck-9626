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
  return <span className="text-arcade-line" aria-hidden>•</span>;
}

function Equalizer() {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="animate-eq w-[2px] origin-bottom rounded-sm bg-arcade-magenta/80"
          style={{ height: "100%", animationDelay: `${i * 0.17}s` }}
        />
      ))}
    </span>
  );
}

export function StatusBar({ config }: StatusBarProps) {
  return (
    <footer className="flex items-center justify-between gap-4 rounded-md border border-white/[0.05] bg-black/30 px-3.5 py-2.5 text-[10px] tracking-hud text-[color:var(--text-low)]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="shrink-0 text-arcade-cyan/80">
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
        <span className="text-arcade-magenta/70">
          {SOUNDTRACK_LABELS[config.soundtrack].toUpperCase()}
        </span>
        <Dot />
        <span className="font-display animate-blink text-[8px] text-arcade-amber/80">
          CREDIT 1
        </span>
      </div>
    </footer>
  );
}
