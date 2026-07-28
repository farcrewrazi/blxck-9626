"use client";

import { motion } from "framer-motion";
import { ArcadeButton } from "@/components/ui/ArcadeButton";
import { Win95TitleBar } from "@/components/ui/Win95TitleBar";
import { ScoreDisplay } from "@/components/game/ScoreDisplay";
import { formatClock } from "@/lib/labels";

type GameOverModalProps = {
  score: number;
  lines: number;
  level: number;
  maxCombo: number;
  durationMs: number;
  isPersonalBest: boolean;
  onPlayAgain: () => void;
  onViewResults: () => void;
  onMainMenu: () => void;
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 + i * 0.07, duration: 0.28, ease: "easeOut" as const },
  }),
};

export function GameOverModal({
  score,
  lines,
  level,
  maxCombo,
  durationMs,
  isPersonalBest,
  onPlayAgain,
  onViewResults,
  onMainMenu,
}: GameOverModalProps) {
  const stats: Array<[string, string]> = [
    ["LINES", String(lines)],
    ["LEVEL", String(level).padStart(2, "0")],
    ["MAX COMBO", `×${Math.max(0, maxCombo)}`],
    ["TIME", formatClock(durationMs)],
  ];

  return (
    <motion.div
      className="modal-scrim fixed inset-0 z-50 flex items-center justify-center bg-[color:var(--scrim)] p-4 backdrop-blur-lg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-label="Game over"
    >
      <div
        className="modal-aura animate-soft-breathe pointer-events-none absolute h-80 w-80 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--accent-soft)" }}
        aria-hidden
      />
      <motion.div
        className="glass-panel modal-depth modal-card w-full max-w-sm overflow-hidden"
        initial={{ opacity: 0, y: 16, scale: 0.97, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 12, scale: 0.98, filter: "blur(4px)" }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <Win95TitleBar title="GAME OVER" />
        <div className="modal-body p-6 sm:p-8">
          <motion.p
            className="panel-title text-center"
            variants={item}
            initial="hidden"
            animate="show"
            custom={0}
          >
            Session Complete
          </motion.p>
          <motion.h2
            className="font-display text-glow-accent-2 mt-2 text-center text-2xl tracking-arcade text-[color:var(--accent-2)]"
            variants={item}
            initial="hidden"
            animate="show"
            custom={1}
          >
            GAME OVER
          </motion.h2>

          <motion.div
            className="mt-6 flex flex-col items-center gap-2 rounded-md border border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] px-4 py-4"
            style={{ boxShadow: "0 0 14px var(--accent-glow)" }}
            variants={item}
            initial="hidden"
            animate="show"
            custom={2}
          >
            <span className="panel-title">Final Score</span>
            <ScoreDisplay value={score} size="lg" />
            {isPersonalBest && (
              <span className="font-display text-glow-accent animate-pulse-glow mt-1 text-[9px] tracking-arcade text-[color:var(--accent)]">
                NEW PERSONAL BEST
              </span>
            )}
          </motion.div>

          <motion.div
            className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5"
            variants={item}
            initial="hidden"
            animate="show"
            custom={3}
          >
            {stats.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-2">
                <span className="text-[9px] tracking-hud text-[color:var(--text-low)]">{label}</span>
                <span className="hud-value font-display text-[11px]">{value}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="mt-6 flex flex-col gap-2.5"
            variants={item}
            initial="hidden"
            animate="show"
            custom={4}
          >
            <ArcadeButton variant="primary" size="lg" onClick={onPlayAgain} autoFocus>
              PLAY AGAIN
            </ArcadeButton>
            <ArcadeButton onClick={onViewResults}>VIEW RESULTS</ArcadeButton>
            <ArcadeButton onClick={onMainMenu}>MAIN MENU</ArcadeButton>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
