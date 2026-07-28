"use client";

import { useEffect, useRef, useState } from "react";
import { padScore } from "@/lib/labels";

type ScoreDisplayProps = {
  value: number;
  size?: "md" | "lg";
};

export function ScoreDisplay({ value, size = "md" }: ScoreDisplayProps) {
  const [display, setDisplay] = useState(value);
  const [bump, setBump] = useState(0);
  const prevRef = useRef(value);

  useEffect(() => {
    const prev = prevRef.current;
    if (value === prev) return;
    prevRef.current = value;
    setBump((b) => b + 1);

    const diff = value - prev;
    const steps = 14;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setDisplay(Math.round(prev + diff * eased));
      if (step >= steps) clearInterval(interval);
    }, 26);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <span
      key={bump}
      className={`font-display animate-score-pop text-glow-accent tabular-nums leading-none text-[color:var(--accent)] ${
        size === "lg" ? "text-lg sm:text-xl lg:text-[22px]" : "text-[13px] sm:text-sm lg:text-base"
      }`}
    >
      {padScore(display)}
    </span>
  );
}
