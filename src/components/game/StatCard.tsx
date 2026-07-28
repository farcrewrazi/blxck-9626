"use client";

import type { ReactNode } from "react";

type StatCardProps = {
  label: string;
  value: ReactNode;
  className?: string;
};

export function StatCard({ label, value, className = "" }: StatCardProps) {
  return (
    <div className={`flex items-baseline justify-between gap-2 ${className}`}>
      <span className="panel-title">{label}</span>
      <span className="hud-value font-display text-[11px] leading-none">{value}</span>
    </div>
  );
}
