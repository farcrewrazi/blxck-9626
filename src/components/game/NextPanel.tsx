"use client";

import { motion } from "framer-motion";
import type { Piece } from "@/game/types";
import { Panel } from "@/components/ui/Panel";
import { PiecePreview } from "@/components/game/PiecePreview";

type NextPanelProps = {
  pieces: Piece[];
};

const QUEUE_OPACITY = [1, 0.62, 0.48, 0.38];

export function NextPanel({ pieces }: NextPanelProps) {
  const queue = pieces.slice(0, 4);

  return (
    <Panel title="Next" accent="cyan" className="flex-1">
      <div className="flex flex-1 flex-col items-center justify-around gap-1.5">
        {queue.map((piece, i) => (
          <div
            key={`${i}-${piece.type}`}
            className={`flex items-center justify-center ${
              i === 0
                ? "min-h-[60px] rounded-md border border-[color:var(--hud-inset-border)] bg-[color:var(--well)] px-6 py-1.5"
                : "min-h-[30px]"
            }`}
            style={{ opacity: QUEUE_OPACITY[i] ?? 0.35 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, delay: i * 0.03 }}
            >
              <PiecePreview type={piece.type} cellSize={i === 0 ? 12 : 7} />
            </motion.div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
