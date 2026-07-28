"use client";

import { useEffect, useRef, useState } from "react";
import type { GameStatus } from "@/game/types";
import { formatClock } from "@/lib/labels";

type TimerDisplayProps = {
  startedAt: number;
  status: GameStatus;
};

export function useSessionClock(startedAt: number, status: GameStatus): number {
  const [elapsed, setElapsed] = useState(0);
  const accumulatedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    accumulatedRef.current = 0;
    lastTickRef.current = null;
    setElapsed(0);
  }, [startedAt]);

  useEffect(() => {
    if (status !== "playing") {
      lastTickRef.current = null;
      return;
    }
    lastTickRef.current = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const last = lastTickRef.current ?? now;
      accumulatedRef.current += now - last;
      lastTickRef.current = now;
      setElapsed(accumulatedRef.current);
    }, 250);
    return () => clearInterval(id);
  }, [status, startedAt]);

  return elapsed;
}

export function TimerValue({ startedAt, status }: TimerDisplayProps) {
  const elapsed = useSessionClock(startedAt, status);
  return (
    <span className="hud-value font-display text-[11px] leading-none">
      {formatClock(elapsed)}
    </span>
  );
}
