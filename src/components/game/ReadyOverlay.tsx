"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { GameConfig, PieceType } from "@/game/types";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { Win95TitleBar } from "@/components/ui/Win95TitleBar";
import { PiecePreview } from "@/components/game/PiecePreview";
import { DIFFICULTY_LABELS, MODE_LABELS, THEME_LABELS } from "@/lib/labels";
import { initAudio, playSfx } from "@/lib/audio/sfx";

export const CONTROLS_SEEN_KEY = "blxck-controls-seen";

type ReadyOverlayProps = {
  config: GameConfig;
  onStart: () => void;
};

const CONTROLS: Array<{ keys: string[]; label: string }> = [
  { keys: ["←", "→"], label: "MOVE" },
  { keys: ["↓"], label: "SOFT DROP" },
  { keys: ["SPACE", "↑", "X"], label: "ROTATE →" },
  { keys: ["Z"], label: "ROTATE ←" },
  { keys: ["C"], label: "HOLD" },
  { keys: ["ESC"], label: "PAUSE" },
];

const PIECES: PieceType[] = ["I", "O", "T", "S", "Z", "J", "L"];

const row = {
  hidden: { opacity: 0, x: -10 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.18 + i * 0.05, duration: 0.22, ease: "easeOut" as const },
  }),
};

export function ReadyOverlay({ config, onStart }: ReadyOverlayProps) {
  const [dontShow, setDontShow] = useState(false);
  const dontShowRef = useRef(false);
  dontShowRef.current = dontShow;
  const startedRef = useRef(false);

  const begin = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    if (dontShowRef.current) {
      try {
        localStorage.setItem(CONTROLS_SEEN_KEY, "1");
      } catch {}
    }
    initAudio();
    playSfx("buttonClick");
    onStart();
  }, [onStart]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      begin();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [begin]);

  return (
    <motion.div
      className="modal-scrim fixed inset-0 z-50 flex items-center justify-center bg-[color:var(--scrim)] p-4 backdrop-blur-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label="Controls guide"
    >
      <motion.div
        className="glass-panel modal-depth modal-card w-full max-w-md overflow-hidden"
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.16 } }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
      >
        <Win95TitleBar title="CONTROLS.EXE" />
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <p className="panel-title">Get Ready</p>
            <p className="truncate text-[8px] font-semibold tracking-hud text-[color:var(--text-low)]">
              {THEME_LABELS[config.theme].toUpperCase()} · {MODE_LABELS[config.mode].toUpperCase()} ·{" "}
              {DIFFICULTY_LABELS[config.difficulty].toUpperCase()}
            </p>
          </div>

          <h2 className="font-display text-glow-accent animate-pulse-glow mt-3 text-center text-2xl tracking-arcade text-[color:var(--accent)] sm:text-3xl">
            READY?
          </h2>
          <p className="mt-2 text-center text-[11px] leading-relaxed text-[color:var(--text-mid)]">
            Standard drops. Five-second refresher, then the stack is yours.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-2">
            {CONTROLS.map((c, i) => (
              <motion.div
                key={c.label}
                className="flex items-center justify-between gap-2"
                variants={row}
                initial="hidden"
                animate="show"
                custom={i}
              >
                <span className="flex items-center gap-1">
                  {c.keys.map((k) => (
                    <kbd key={k} className="kbd-key">
                      {k}
                    </kbd>
                  ))}
                </span>
                <span className="text-[9px] font-semibold tracking-hud text-[color:var(--text-mid)]">
                  {c.label}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-center gap-2.5 rounded-md border border-[color:var(--hud-inset-border)] bg-[color:var(--well)] px-3 py-2.5">
            {PIECES.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42 + i * 0.06, duration: 0.2, ease: "easeOut" }}
                className="transition-transform duration-150 hover:-translate-y-1"
              >
                <PiecePreview type={t} cellSize={6} />
              </motion.span>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3">
            <ArcadeButton variant="primary" size="lg" onClick={begin} autoFocus>
              [ DROP IN ]
            </ArcadeButton>
            <div className="flex items-center justify-between gap-3">
              <label className="flex cursor-pointer items-center gap-2 text-[9px] font-semibold tracking-hud text-[color:var(--text-low)]">
                <input
                  type="checkbox"
                  checked={dontShow}
                  onChange={(e) => setDontShow(e.target.checked)}
                  className="h-3 w-3 accent-[color:var(--accent)]"
                />
                DON&apos;T SHOW AGAIN
              </label>
              <span className="font-display animate-blink text-[8px] tracking-arcade text-[color:var(--text-low)]">
                PRESS ANY KEY
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
