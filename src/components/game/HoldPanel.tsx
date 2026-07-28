"use client";

import { motion } from "framer-motion";
import type { Piece } from "@/game/types";
import { Panel } from "@/components/ui/Panel";
import { PiecePreview } from "@/components/game/PiecePreview";

type HoldPanelProps = {
  heldPiece: Piece | null;
  canHold: boolean;
};

export function HoldPanel({ heldPiece, canHold }: HoldPanelProps) {
  return (
    <Panel title="Hold" accent="cyan" className="flex-1">
      <div className="flex flex-1 items-center justify-center">
        {heldPiece ? (
          <motion.div
            key={heldPiece.type}
            initial={{ opacity: 0, x: -10, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <PiecePreview type={heldPiece.type} cellSize={13} dimmed={!canHold} />
          </motion.div>
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-md border border-dashed border-arcade-line">
            <span className="font-display text-[10px] text-arcade-line">?</span>
          </div>
        )}
      </div>
      <p className="mt-1 hidden text-center text-[9px] tracking-hud text-[color:var(--text-low)] lg:block">
        {canHold ? "PRESS C" : "LOCKED"}
      </p>
    </Panel>
  );
}
