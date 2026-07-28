"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type ArcadeButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
  size?: "md" | "lg";
  className?: string;
  autoFocus?: boolean;
};

const VARIANTS = {
  primary:
    "border-arcade-cyan/60 bg-arcade-cyan/10 text-arcade-cyan hover:bg-arcade-cyan hover:text-arcade-dark hover:shadow-glow-cyan-strong",
  secondary:
    "border-arcade-line bg-white/[0.03] text-[#9db1d1] hover:border-arcade-cyan/50 hover:text-[#eaf2ff] hover:bg-white/[0.06]",
  danger:
    "border-arcade-red/40 bg-arcade-red/5 text-arcade-red/90 hover:border-arcade-red/70 hover:bg-arcade-red/15 hover:text-arcade-red",
} as const;

const SIZES = {
  md: "px-5 py-2.5 text-[10px]",
  lg: "px-7 py-3.5 text-xs",
} as const;

export function ArcadeButton({
  children,
  onClick,
  variant = "secondary",
  size = "md",
  className = "",
  autoFocus,
}: ArcadeButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      autoFocus={autoFocus}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={{ duration: 0.12 }}
      className={`font-display w-full rounded-md border transition-[color,background-color,border-color,box-shadow] duration-150 tracking-arcade ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
