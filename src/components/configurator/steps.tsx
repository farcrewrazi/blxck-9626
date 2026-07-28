"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import type { GameConfig } from "@/game/types";
import { DIFFICULTY_MODIFIERS, MAX_LEVEL } from "@/game/config/difficulty";
import {
  SOUNDTRACK_ORDER,
  SOUNDTRACK_VISUALS,
  STAGE_ORDER,
  STAGE_VISUALS,
  THEME_ORDER,
  THEME_VISUALS,
} from "@/lib/visuals";
import { DIFFICULTY_LABELS, MODE_LABELS } from "@/lib/labels";
import { ThemeSwatch } from "@/components/landing/ThemeSwatch";
import { previewTrack, stopPreview } from "@/lib/audio/music";
import { playSfx, initAudio } from "@/lib/audio/sfx";

type StepProps = {
  config: GameConfig;
  onPatch: (patch: Partial<GameConfig>) => void;
};

function RadioDot({ on, accent }: { on: boolean; accent: string }) {
  return (
    <span
      className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-150"
      style={{ borderColor: on ? accent : "var(--text-low)" }}
      aria-hidden
    >
      <span
        className="h-2 w-2 rounded-full transition-all duration-150"
        style={{
          backgroundColor: on ? accent : "transparent",
          boxShadow: on ? `0 0 8px ${accent}` : "none",
        }}
      />
    </span>
  );
}

export function LookStep({ config, onPatch }: StepProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {THEME_ORDER.map((id) => {
        const v = THEME_VISUALS[id];
        const on = config.theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onPatch({ theme: id })}
            aria-pressed={on}
            className={`flex items-center gap-4 rounded-panel border p-3 text-left transition-[border-color,box-shadow,background-color] duration-150 ${
              on
                ? "border-[color:var(--card-accent)] bg-[color:var(--well)] shadow-[0_0_20px_var(--card-glow)]"
                : "border-[color:var(--panel-border)] hover:border-[color:var(--card-accent)]/60 hover:bg-[color:var(--well)]"
            }`}
            style={{ "--card-accent": v.accent, "--card-glow": v.glow } as CSSProperties}
          >
            <RadioDot on={on} accent={v.accent} />
            <ThemeSwatch themeId={id} cell={5} className="shrink-0" />
            <span className="min-w-0 flex-1">
              <span
                className="font-display block text-[9px] tracking-arcade"
                style={{ color: on ? v.accent : "var(--text-hi)" }}
              >
                {v.label.toUpperCase()}
              </span>
              <span className="mt-1.5 block truncate text-[11px] text-[color:var(--text-mid)]">
                {v.tagline}
              </span>
            </span>
            <span
              className="hidden rounded-sm border px-1.5 py-0.5 text-[7px] font-semibold tracking-hud sm:block"
              style={{ borderColor: `${v.accent}45`, color: v.accent }}
            >
              {v.era}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function SoundStep({ config, onPatch }: StepProps) {
  const [previewing, setPreviewing] = useState<string | null>(null);

  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {SOUNDTRACK_ORDER.map((id) => {
        const t = SOUNDTRACK_VISUALS[id];
        const on = config.soundtrack === id;
        const spinning = on || previewing === id;
        return (
          <div
            key={id}
            role="button"
            tabIndex={0}
            onClick={() => onPatch({ soundtrack: id })}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onPatch({ soundtrack: id });
              }
            }}
            aria-pressed={on}
            className={`group cursor-pointer rounded-panel border p-3.5 text-left transition-[border-color,box-shadow,background-color] duration-150 ${
              on
                ? "border-[color:var(--card-accent)] bg-[color:var(--well)] shadow-[0_0_20px_var(--card-glow)]"
                : "border-[color:var(--panel-border)] hover:border-[color:var(--card-accent)]/60 hover:bg-[color:var(--well)]"
            }`}
            style={
              {
                "--card-accent": t.accent,
                "--card-glow": `${t.accent}3d`,
              } as CSSProperties
            }
          >
            <div className="flex items-center justify-between">
              <span className="text-[7px] font-semibold tracking-hud text-[color:var(--text-low)]">
                SIDE {t.side}
              </span>
              <span className="text-[8px] tabular-nums tracking-hud text-[color:var(--text-low)]">
                {t.duration}
              </span>
            </div>

            <p
              className="font-display mt-2.5 text-[9px] leading-relaxed tracking-arcade"
              style={{ color: on ? t.accent : "var(--text-hi)" }}
            >
              {t.label.toUpperCase()}
            </p>
            <p className="mt-1.5 text-[10px] tracking-hud text-[color:var(--text-mid)]">{t.mood.toUpperCase()}</p>

            <div className="mt-3.5 flex items-center justify-between border-t border-[color:var(--hud-inset-border)] pt-3">
              <div className="flex items-center gap-2" aria-hidden>
                {[0, 1].map((i) => (
                  <span
                    key={i}
                    className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                      spinning ? "animate-reel-spin" : ""
                    }`}
                    style={{ borderColor: on ? t.accent : "var(--text-low)" }}
                  >
                    <span
                      className="h-1 w-1 rounded-full"
                      style={{ backgroundColor: on ? t.accent : "var(--text-low)" }}
                    />
                  </span>
                ))}
                <span className="flex h-3 items-end gap-[2px]" aria-hidden>
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`w-[2.5px] origin-bottom rounded-sm ${spinning ? "animate-eq" : ""}`}
                      style={{
                        height: "100%",
                        backgroundColor: t.accent,
                        opacity: spinning ? 1 : 0.25,
                        animationDuration: `${(60 / t.bpm) * (1.5 + (i % 2) * 0.6)}s`,
                        animationDelay: `${i * 0.12}s`,
                      }}
                    />
                  ))}
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  initAudio();
                  if (previewing === id) {
                    stopPreview();
                    setPreviewing(null);
                  } else {
                    previewTrack(id);
                    setPreviewing(id);
                    playSfx("buttonClick");
                  }
                }}
                className="rounded-sm border border-[color:var(--hud-inset-border)] px-2 py-1 text-[8px] font-bold tracking-hud text-[color:var(--text-mid)] transition-colors hover:border-[color:var(--card-accent)] hover:text-[color:var(--card-accent)]"
              >
                {previewing === id ? "■ STOP" : "▶ PREVIEW"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ModeStep({ config, onPatch }: StepProps) {
  const modes: Array<{ id: GameConfig["mode"]; quote: string; live: boolean }> = [
    { id: "solo", quote: "You vs the stack. Endless, one board, no mercy.", live: true },
    { id: "cpu", quote: "Beat an increasingly aggressive machine.", live: false },
    { id: "multiplayer", quote: "Send garbage. Destroy friendships.", live: false },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2.5">
        {modes.map((m) => {
          const on = config.mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              disabled={!m.live}
              onClick={() => m.live && onPatch({ mode: m.id })}
              aria-pressed={on}
              className={`flex items-center gap-4 rounded-panel border p-3.5 text-left transition-[border-color,box-shadow,background-color] duration-150 ${
                !m.live
                  ? "cursor-not-allowed border-[color:var(--panel-border)] opacity-55"
                  : on
                    ? "border-[color:var(--accent-border)] bg-[color:var(--accent-soft)]"
                    : "border-[color:var(--panel-border)] hover:border-[color:var(--accent-border)] hover:bg-[color:var(--well)]"
              }`}
              style={on && m.live ? { boxShadow: "0 0 14px var(--accent-glow)" } : undefined}
            >
              <RadioDot on={on} accent="var(--accent)" />
              <span className="min-w-0 flex-1">
                <span
                  className={`font-display block text-[9px] tracking-arcade ${
                    on ? "text-[color:var(--accent)]" : "text-[color:var(--text-hi)]"
                  }`}
                >
                  {MODE_LABELS[m.id]}
                </span>
                <span className="mt-1.5 block text-[11px] text-[color:var(--text-mid)]">{m.quote}</span>
              </span>
              {m.live ? (
                <span className="flex items-center gap-1.5 text-[8px] font-semibold tracking-hud text-[color:var(--accent)]">
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--accent)]"
                    style={{ boxShadow: "0 0 6px var(--accent-glow)" }}
                    aria-hidden
                  />
                  LIVE
                </span>
              ) : (
                <span className="rounded-sm border border-[color:var(--hud-inset-border)] px-1.5 py-0.5 text-[8px] font-semibold tracking-hud text-[color:var(--text-low)]">
                  SOON
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div>
        <p className="panel-title mb-2.5">DROP SPEED</p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {(Object.keys(DIFFICULTY_MODIFIERS) as Array<GameConfig["difficulty"]>).map((d) => {
            const mod = DIFFICULTY_MODIFIERS[d];
            const on = config.difficulty === d;
            const speedPct = Math.round((mod.speedMultiplier / 1.5) * 100);
            return (
              <button
                key={d}
                type="button"
                onClick={() => onPatch({ difficulty: d })}
                aria-pressed={on}
                className={`rounded-panel border p-3 text-left transition-[border-color,box-shadow,background-color] duration-150 ${
                  on
                    ? "border-[color:var(--accent-2)] bg-[color:var(--accent-soft)]"
                    : "border-[color:var(--panel-border)] hover:border-[color:var(--accent-2)] hover:bg-[color:var(--well)]"
                }`}
                style={on ? { boxShadow: "0 0 14px var(--accent-2-glow)" } : undefined}
              >
                <span
                  className={`font-display block text-[8px] tracking-arcade ${
                    on ? "text-[color:var(--accent-2)]" : "text-[color:var(--text-hi)]"
                  }`}
                >
                  {DIFFICULTY_LABELS[d].toUpperCase()}
                </span>
                <span className="mt-2 block text-[8px] tracking-hud text-[color:var(--text-low)]">
                  START LVL {String(mod.startLevel).padStart(2, "0")}
                </span>
                <span className="mt-1.5 block h-1 w-full overflow-hidden rounded-full bg-[color:var(--well)]" aria-hidden>
                  <span
                    className="block h-full rounded-full bg-[color:var(--accent-2)] transition-all duration-300"
                    style={{ width: `${speedPct}%`, opacity: on ? 1 : 0.45 }}
                  />
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-[9px] tracking-hud text-[color:var(--text-low)]">
          GRAVITY CURVE SCALES TO LEVEL {MAX_LEVEL} — SEE IT LIVE IN THE PREVIEW
        </p>
      </div>
    </div>
  );
}

export function StageStep({ config, onPatch }: StepProps) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2">
      {STAGE_ORDER.map((id, i) => {
        const s = STAGE_VISUALS[id];
        const on = config.stage === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onPatch({ stage: id })}
            aria-pressed={on}
            className={`group overflow-hidden rounded-panel border text-left transition-[border-color,box-shadow,transform] duration-150 hover:-translate-y-0.5 ${
              on
                ? "border-[color:var(--card-accent)] shadow-[0_0_22px_var(--card-glow)]"
                : "border-[color:var(--panel-border)] hover:border-[color:var(--card-accent)]/60"
            }`}
            style={{ "--card-accent": s.accent, "--card-glow": `${s.accent}38` } as CSSProperties}
          >
            <span className="relative block h-16 w-full overflow-hidden" style={{ background: s.bg }} aria-hidden>
              <span
                className="absolute bottom-2 left-3 h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: s.accent, boxShadow: `0 0 8px ${s.accent}` }}
              />
              <span className="font-display absolute right-2.5 top-2.5 text-[8px] tracking-arcade text-white/60">
                {String(i + 1).padStart(2, "0")}
              </span>
            </span>
            <span className="block p-3">
              <span
                className="font-display block text-[9px] tracking-arcade"
                style={{ color: on ? s.accent : "var(--text-hi)" }}
              >
                {s.label.toUpperCase()}
              </span>
              <span className="mt-1.5 block text-[11px] text-[color:var(--text-mid)]">{s.mood}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
