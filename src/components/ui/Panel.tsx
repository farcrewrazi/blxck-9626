"use client";

import type { ReactNode } from "react";

type PanelAccent = "cyan" | "magenta" | "green" | "amber" | "purple" | "none";

type PanelProps = {
  title?: string;
  accent?: PanelAccent;
  className?: string;
  bodyClassName?: string;
  interactive?: boolean;
  children: ReactNode;
};

function bodyPadding(title: string | undefined): string {
  return title ? "px-3 pb-3 pt-1" : "px-3 pb-3 pt-3";
}

const ACCENT_DOT: Record<PanelAccent, string> = {
  cyan: "bg-arcade-cyan shadow-glow-cyan",
  magenta: "bg-arcade-magenta shadow-glow-magenta",
  green: "bg-arcade-green shadow-glow-green",
  amber: "bg-arcade-amber shadow-glow-amber",
  purple: "bg-arcade-purple shadow-glow-purple",
  none: "bg-transparent",
};

export function Panel({
  title,
  accent = "none",
  className = "",
  bodyClassName,
  interactive = false,
  children,
}: PanelProps) {
  const body = bodyClassName ?? bodyPadding(title);
  return (
    <section
      className={`glass-panel flex min-h-0 flex-col ${
        interactive ? "glass-panel-hover" : ""
      } ${className}`}
    >
      {title && (
        <header className="flex items-center justify-between gap-2 px-3 pb-1 pt-2.5">
          <span className="panel-title">{title}</span>
          {accent !== "none" && (
            <span className={`panel-dot h-1 w-1 rounded-full ${ACCENT_DOT[accent]}`} aria-hidden />
          )}
        </header>
      )}
      <div className={`flex min-h-0 flex-1 flex-col ${body}`}>{children}</div>
    </section>
  );
}
