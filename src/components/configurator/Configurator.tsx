"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { GameConfig } from "@/game/types";
import { createSessionId, loadGameConfig, saveGameConfig } from "@/lib/gameConfig";
import { DIFFICULTY_LABELS, MODE_LABELS, SOUNDTRACK_LABELS, STAGE_LABELS, THEME_LABELS } from "@/lib/labels";
import { MiniGamePreview } from "@/components/configurator/MiniGamePreview";
import { LookStep, ModeStep, SoundStep, StageStep } from "@/components/configurator/steps";
import { useTheme } from "@/lib/theme/ThemeProvider";

const STEPS = [
  { id: "look", num: "01", label: "LOOK", title: "CHOOSE YOUR LOOK", sub: "Theme restyles the rig instantly — even mid-game." },
  { id: "sound", num: "02", label: "SOUND", title: "CHOOSE YOUR SOUND", sub: "The soundtrack layers up as your level climbs." },
  { id: "mode", num: "03", label: "MODE", title: "CHOOSE YOUR BATTLE", sub: "Pick the fight, then tune the drop speed." },
  { id: "stage", num: "04", label: "STAGE", title: "CHOOSE YOUR STAGE", sub: "The world around the board. It evolves as you do." },
] as const;

const STEP_COPY: Record<(typeof STEPS)[number]["id"], { title: string; sub: string }> = STEPS.reduce(
  (acc, s) => ({ ...acc, [s.id]: { title: s.title, sub: s.sub } }),
  {} as Record<(typeof STEPS)[number]["id"], { title: string; sub: string }>
);

export function Configurator() {
  const router = useRouter();
  const params = useSearchParams();
  const { theme, setTheme } = useTheme();
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [step, setStep] = useState(() => {
    const requested = params.get("step");
    const idx = STEPS.findIndex((s) => s.id === requested);
    return idx >= 0 ? idx : 0;
  });
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const loaded = loadGameConfig();
    setConfig(loaded);
    setTheme(loaded.theme);
  }, [setTheme]);

  useEffect(() => {
    if (config) {
      saveGameConfig(config);
      setTheme(config.theme);
    }
  }, [config, setTheme]);

  const patch = useCallback((p: Partial<GameConfig>) => {
    setConfig((prev) => (prev ? { ...prev, ...p } : prev));
  }, []);

  const goTo = useCallback((next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(Math.min(STEPS.length - 1, Math.max(0, next)));
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(step + 1);
      if (e.key === "ArrowLeft") goTo(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, step]);

  const dropIn = useCallback(() => {
    if (!config) return;
    saveGameConfig(config);
    router.push(`/game/${createSessionId("solo")}`);
  }, [config, router]);

  if (!config) {
    return (
      <main className="bg-arcade-stage flex min-h-dvh items-center justify-center">
        <p className="font-display text-glow-accent animate-blink text-[10px] tracking-arcade text-[color:var(--accent)]">
          LOADING RIG<span className="text-[color:var(--text-low)]">_</span>
        </p>
      </main>
    );
  }

  const active = STEPS[step];
  const last = step === STEPS.length - 1;

  const summary = `${THEME_LABELS[config.theme]} · ${SOUNDTRACK_LABELS[config.soundtrack]} · ${MODE_LABELS[config.mode]} · ${DIFFICULTY_LABELS[config.difficulty]} · ${STAGE_LABELS[config.stage]}`;

  return (
    <main className="bg-arcade-stage relative min-h-dvh overflow-x-clip">
      <div className="bg-arcade-grid animate-grid-drift pointer-events-none fixed inset-0" aria-hidden />
      {(theme === "arcade-96" || theme === "midnight-rave") && (
        <div className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-30" aria-hidden />
      )}

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
        <header className="flex items-center justify-between gap-4 py-6">
          <Link
            href="/"
            className="group flex items-center gap-2 text-[10px] font-semibold tracking-hud text-[color:var(--text-mid)] transition-colors hover:text-[color:var(--accent)]"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">&lt;</span>
            ARCADE
          </Link>
          <h1 className="font-display text-xs tracking-arcade text-[color:var(--text-hi)] sm:text-sm">
            YOUR <span className="text-glow-accent text-[color:var(--accent)]">GAME</span>
          </h1>
          <span className="flex items-center gap-1.5 text-[8px] font-semibold tracking-hud text-[color:var(--accent)]">
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--accent)]"
              style={{ boxShadow: "0 0 8px var(--accent-glow)" }}
              aria-hidden
            />
            AUTO-SAVE
          </span>
        </header>

        <nav className="mb-6" aria-label="Configurator steps">
          <div className="flex gap-1.5 sm:gap-2">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                aria-current={i === step ? "step" : undefined}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md border px-2 py-2.5 transition-[border-color,background-color,color] duration-150 sm:px-3 ${
                  i === step
                    ? "border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] text-[color:var(--accent)]"
                    : i < step
                      ? "border-[color:var(--hud-inset-border)] bg-[color:var(--well)] text-[color:var(--text-mid)] hover:border-[color:var(--accent-border)]"
                      : "border-[color:var(--panel-border)] text-[color:var(--text-low)] hover:border-[color:var(--accent-border)] hover:text-[color:var(--text-mid)]"
                }`}
              >
                <span className="font-display text-[8px]">{s.num}</span>
                <span className="hidden text-[9px] font-bold tracking-hud sm:block">{s.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-[color:var(--well)]" aria-hidden>
            <motion.div
              className="h-full bg-[color:var(--accent)]"
              style={{ boxShadow: "0 0 8px var(--accent-glow)" }}
              animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </div>
        </nav>

        <div className="mb-5 lg:hidden">
          <div className="sticky top-2 z-30 flex justify-center">
            <MiniGamePreview config={config} compact />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 26 * dir }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -26 * dir }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <div className="mb-5">
                  <h2 className="font-display text-sm tracking-arcade text-[color:var(--text-hi)] sm:text-base">
                    {STEP_COPY[active.id].title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[color:var(--text-mid)]">
                    {STEP_COPY[active.id].sub}
                  </p>
                </div>

                {active.id === "look" && <LookStep config={config} onPatch={patch} />}
                {active.id === "sound" && <SoundStep config={config} onPatch={patch} />}
                {active.id === "mode" && <ModeStep config={config} onPatch={patch} />}
                {active.id === "stage" && <StageStep config={config} onPatch={patch} />}

                {last && (
                  <div className="mt-6 rounded-panel border border-[color:var(--panel-border)] bg-[color:var(--hud-inset)] p-4">
                    <p className="panel-title mb-2">FINAL RIG</p>
                    <p className="text-[11px] font-semibold tracking-arcade text-[color:var(--accent)]">{summary.toUpperCase()}</p>
                    <p className="mt-2 text-[10px] tracking-hud text-[color:var(--text-low)]">
                      GUEST SESSION · SCORES SAVE LOCALLY · NO ACCOUNT NEEDED
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between gap-3">
              {step === 0 ? (
                <Link
                  href="/"
                  className="arcade-btn font-display rounded-md border border-[color:var(--panel-border)] bg-[color:var(--well)] px-5 py-3 text-[9px] tracking-arcade text-[color:var(--text-mid)] transition-colors hover:border-[color:var(--accent-border)] hover:text-[color:var(--text-hi)]"
                >
                  &lt; EXIT
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className="arcade-btn font-display rounded-md border border-[color:var(--panel-border)] bg-[color:var(--well)] px-5 py-3 text-[9px] tracking-arcade text-[color:var(--text-mid)] transition-colors hover:border-[color:var(--accent-border)] hover:text-[color:var(--text-hi)]"
                >
                  &lt; BACK
                </button>
              )}

              {last ? (
                <motion.button
                  type="button"
                  onClick={dropIn}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.13 }}
                  className="arcade-btn arcade-btn-primary font-display rounded-md border-2 border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] px-8 py-3 text-[10px] tracking-arcade text-[color:var(--accent)] transition-colors duration-150 hover:bg-[color:var(--accent)] hover:text-[color:var(--on-accent)]"
                  style={{ boxShadow: "0 0 14px var(--accent-glow)" }}
                >
                  [ DROP IN &gt; ]
                </motion.button>
              ) : (
                <button
                  type="button"
                  onClick={() => goTo(step + 1)}
                  className="arcade-btn arcade-btn-primary font-display rounded-md border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] px-7 py-3 text-[10px] tracking-arcade text-[color:var(--accent)] transition-colors duration-150 hover:bg-[color:var(--accent)] hover:text-[color:var(--on-accent)]"
                >
                  CONTINUE &gt;
                </button>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-6">
              <MiniGamePreview config={config} />
              <p className="mt-3 text-center text-[9px] tracking-hud text-[color:var(--text-low)]">
                ← → KEYS SWITCH STEPS · CHANGES APPLY LIVE
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
