"use client";

import type { StageId } from "@/game/types";
import { Panel } from "@/components/ui/Panel";
import { STAGE_LABELS } from "@/lib/labels";

type StageDisplayProps = {
  stage: StageId;
};

export function StageDisplay({ stage }: StageDisplayProps) {
  return (
    <Panel title="Stage" accent="purple">
      <div className="flex items-center justify-center py-1">
        <span className="font-display text-glow-accent-2 text-lg leading-none text-[color:var(--accent-2)]">
          01
        </span>
      </div>
      <p className="mt-1 truncate text-center text-[9px] tracking-hud text-[color:var(--text-low)]">
        {STAGE_LABELS[stage].toUpperCase()}
      </p>
    </Panel>
  );
}
