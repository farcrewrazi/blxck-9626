"use client";

import type { ReactNode } from "react";
import { useAccessibility } from "@/lib/accessibility";
import { useTheme } from "@/lib/theme/ThemeProvider";

type CrtEffectProps = {
  children: ReactNode;
  className?: string;
};

export function CrtEffect({ children, className = "" }: CrtEffectProps) {
  const { motion } = useAccessibility();
  const { theme } = useTheme();

  const showScanlines = theme === "arcade-96" || theme === "midnight-rave";
  const showVignette = theme !== "gameboy" && theme !== "win95";
  const animated = motion === "full";

  return (
    <div className={`relative ${className}`}>
      {children}
      {showScanlines && (
        <div
          className={`crt-scanlines pointer-events-none absolute inset-0 z-40 rounded-[inherit] ${
            animated ? "animate-scanline-shimmer" : "opacity-40"
          }`}
          aria-hidden
        />
      )}
      {showVignette && (
        <div className="crt-vignette pointer-events-none absolute inset-0 z-40 rounded-[inherit]" aria-hidden />
      )}
      {theme === "arcade-96" && (
        <div
          className="pointer-events-none absolute inset-0 z-30 rounded-[inherit]"
          style={{
            boxShadow: "inset 0 0 60px rgba(34, 211, 238, 0.03), inset 0 0 20px rgba(0, 0, 0, 0.4)",
          }}
          aria-hidden
        />
      )}
    </div>
  );
}
