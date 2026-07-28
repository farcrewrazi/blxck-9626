"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { ThemeId } from "@/game/types";
import { loadGameConfig, saveGameConfig } from "@/lib/gameConfig";
import { THEME_ORDER, THEME_VISUALS } from "@/lib/visuals";
import { ThemeSwatch } from "@/components/landing/ThemeSwatch";

export function ArenaSection() {
  const [selected, setSelected] = useState<ThemeId | null>(null);

  useEffect(() => {
    setSelected(loadGameConfig().theme);
  }, []);

  const select = (theme: ThemeId) => {
    setSelected(theme);
    saveGameConfig({ ...loadGameConfig(), theme });
  };

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="panel-title mb-2">SELECT THEME</p>
          <h2 className="font-display text-lg tracking-arcade text-[color:var(--text-hi)] sm:text-2xl">
            CHOOSE YOUR <span className="text-glow-accent text-[color:var(--accent)]">ARENA</span>
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="shadow-glow-accent-4 h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--accent-4)]" aria-hidden />
          <span className="text-[10px] tracking-hud text-[color:var(--text-low)]">05 RIGS ONLINE</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {THEME_ORDER.map((id, i) => {
          const v = THEME_VISUALS[id];
          const signature = id === "arcade-96";
          const active = selected === id;
          return (
            <motion.button
              key={id}
              type="button"
              onClick={() => select(id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              aria-pressed={active}
              className={`group relative flex flex-col overflow-hidden rounded-panel border p-3 text-left transition-[border-color,box-shadow] duration-200 sm:p-4 ${
                signature ? "lg:col-span-2 lg:row-span-2" : ""
              } ${
                active
                  ? "border-[color:var(--card-accent)] shadow-[0_0_28px_var(--card-glow)]"
                  : "border-[color:var(--panel-border)] hover:border-[color:var(--card-accent)] hover:shadow-[0_0_22px_var(--card-glow)]"
              }`}
              style={
                {
                  background: "var(--panel-bg)",
                  "--card-accent": v.accent,
                  "--card-glow": v.glow,
                } as CSSProperties
              }
            >
              <div className="mb-3 flex w-full items-center justify-between gap-2">
                <span
                  className="rounded-sm border px-1.5 py-0.5 text-[8px] font-semibold tracking-hud"
                  style={{ borderColor: `${v.accent}55`, color: v.accent }}
                >
                  {v.era}
                </span>
                {signature && (
                  <span className="font-display text-[7px] tracking-arcade text-[color:var(--accent-3)]">
                    SIGNATURE
                  </span>
                )}
                <span
                  className={`flex items-center gap-1.5 text-[8px] font-semibold tracking-hud transition-opacity ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ color: v.accent }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: v.accent, boxShadow: `0 0 6px ${v.accent}` }}
                    aria-hidden
                  />
                  EQUIPPED
                </span>
              </div>

              <div className="flex w-full justify-center py-1">
                <ThemeSwatch themeId={id} cell={signature ? 13 : 8} />
              </div>

              <div className={`w-full ${signature ? "mt-4" : "mt-3"}`}>
                <p
                  className={`font-display tracking-arcade ${signature ? "text-[11px] sm:text-xs" : "text-[9px]"}`}
                  style={{ color: active ? v.accent : "var(--text-hi)" }}
                >
                  {v.label.toUpperCase()}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[color:var(--text-mid)]">
                  {v.tagline}
                </p>
                {signature && (
                  <p className="mt-2 hidden text-[11px] leading-relaxed text-[color:var(--text-low)] sm:block">
                    The house look. Scanlines, phosphor glow and chrome — tuned for
                    late nights and high scores.
                  </p>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-6 flex justify-end"
      >
        <Link
          href="/play"
          className="group flex items-center gap-2 text-[11px] font-semibold tracking-hud text-[color:var(--text-mid)] transition-colors hover:text-[color:var(--accent)]"
        >
          TUNE THE FULL RIG
          <span className="transition-transform duration-200 group-hover:translate-x-1">&gt;</span>
        </Link>
      </motion.div>
    </section>
  );
}
