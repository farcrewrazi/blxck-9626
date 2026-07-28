"use client";

import { motion } from "framer-motion";
import { Panel } from "@/components/ui/Panel";
import { LINES_PER_LEVEL, MAX_LEVEL } from "@/game/config/difficulty";

type LevelDisplayProps = {
  level: number;
  lines: number;
};

export function LevelDisplay({ level, lines }: LevelDisplayProps) {
  const progress =
    level >= MAX_LEVEL ? 1 : (lines % LINES_PER_LEVEL) / LINES_PER_LEVEL;

  return (
    <Panel title="Level" accent="green">
      <div className="flex items-center justify-center py-1">
        <motion.span
          key={level}
          initial={{ scale: 1.35, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="font-display text-glow-accent text-2xl leading-none text-[color:var(--accent)]"
        >
          {String(level).padStart(2, "0")}
        </motion.span>
      </div>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-[color:var(--well)]">
        <div
          className="h-full rounded-full bg-[color:var(--accent)] transition-[width] duration-300 ease-out"
          style={{ width: `${Math.round(progress * 100)}%`, boxShadow: "0 0 8px var(--accent-glow)" }}
        />
      </div>
    </Panel>
  );
}
