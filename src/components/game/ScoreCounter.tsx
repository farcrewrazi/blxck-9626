"use client";

import { useEffect, useRef, useState } from "react";

type ScoreCounterProps = {
  value: number;
  label: string;
};

export function ScoreCounter({ value, label }: ScoreCounterProps) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const prev = prevRef.current;
    if (value === prev) return;
    prevRef.current = value;

    const diff = value - prev;
    const steps = 12;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setDisplay(Math.round(prev + (diff * step) / steps));
      if (step >= steps) clearInterval(interval);
    }, 30);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      <span className="font-display text-[10px] text-neutral-500">{label}</span>
      <span className="font-display text-lg text-arcade-cyan">
        {display.toLocaleString()}
      </span>
    </div>
  );
}
