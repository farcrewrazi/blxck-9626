"use client";

import { motion } from "framer-motion";
import { Panel } from "@/components/ui/Panel";

type ComboDisplayProps = {
  combo: number;
  maxCombo: number;
};

export function ComboDisplay({ combo, maxCombo }: ComboDisplayProps) {
  const active = combo >= 1;
  const hot = combo >= 2;

  return (
    <Panel title="Combo" accent="magenta">
      <div className="flex items-center justify-center gap-2 py-1">
        {active ? (
          <motion.span
            key={combo}
            initial={{ scale: 1.4, opacity: 0.3 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`font-display text-xl leading-none ${
              hot
                ? "text-glow-magenta animate-pulse-glow text-arcade-magenta"
                : "text-arcade-magenta/90"
            }`}
          >
            ×{combo}
          </motion.span>
        ) : (
          <span className="font-display text-xl leading-none text-arcade-line">—</span>
        )}
      </div>
      <p className="mt-1 text-center text-[9px] tracking-hud text-[color:var(--text-low)]">
        BEST ×{Math.max(0, maxCombo)}
      </p>
    </Panel>
  );
}
