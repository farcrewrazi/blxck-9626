"use client";

import { motion } from "framer-motion";
import type { Piece } from "@/game/types";
import { Panel } from "@/components/ui/Panel";
import { PiecePreview } from "@/components/game/PiecePreview";

type NextPanelProps = {
  pieces: Piece[];
};

export function NextPanel({ pieces }: NextPanelProps) {
  const queue = pieces.slice(0, 3);

  return (
    <Panel title="Next" accent="magenta" className="flex-1">
      <div className="flex flex-1 flex-col items-center justify-around gap-2">
        {queue.map((piece, i) => (
          <motion.div
            key={`${i}-${piece.type}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, delay: i * 0.03 }}
            className={`flex items-center justify-center ${
              i === 0
                ? "min-h-[64px] rounded-md bg-white/[0.03] px-6 py-2 shadow-panel"
                : "min-h-[36px] opacity-55"
            }`}
          >
            <PiecePreview type={piece.type} cellSize={i === 0 ? 13 : 8} />
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}
