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
    "arcade-btn-primary border-[color:var(--accent-border)] bg-[color:var(--accent-soft)] text-[color:var(--accent)] hover:bg-[color:var(--accent)] hover:text-[color:var(--on-accent)]",
  secondary:
    "arcade-btn-secondary border-[color:var(--panel-border)] bg-[color:var(--well)] text-[color:var(--text-mid)] hover:border-[color:var(--accent-border)] hover:text-[color:var(--text-hi)]",
  danger:
    "arcade-btn-danger border-[color:var(--danger-border)] bg-[color:var(--danger-soft)] text-[color:var(--danger)] hover:border-[color:var(--danger)] hover:text-[color:var(--text-hi)]",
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
      className={`arcade-btn font-display w-full rounded-md border transition-[color,background-color,border-color,box-shadow] duration-150 tracking-arcade ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
