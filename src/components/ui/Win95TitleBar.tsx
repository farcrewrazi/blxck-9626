"use client";

import { useTheme } from "@/lib/theme/ThemeProvider";

type Win95TitleBarProps = {
  title: string;
};

export function Win95TitleBar({ title }: Win95TitleBarProps) {
  const { theme } = useTheme();
  if (theme !== "win95") return null;

  return (
    <div className="win95-titlebar">
      <span>{title}</span>
      <span className="flex items-center gap-[2px]" aria-hidden>
        <span className="win95-titlebar-btn">_</span>
        <span className="win95-titlebar-btn">□</span>
        <span className="win95-titlebar-btn">✕</span>
      </span>
    </div>
  );
}
