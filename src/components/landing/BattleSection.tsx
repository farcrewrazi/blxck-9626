"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import type { GameMode, PieceType } from "@/game/types";
import { createSessionId } from "@/lib/gameConfig";
import { PiecePreview } from "@/components/game/PiecePreview";

type BattleCard = {
  mode: GameMode;
  title: string;
  quote: string;
  detail: string;
  piece: PieceType;
  accent: string;
  glow: string;
  live: boolean;
};

const CARDS: BattleCard[] = [
  {
    mode: "solo",
    title: "SOLO",
    quote: "You vs the stack.",
    detail: "ENDLESS · ONE BOARD · NO MERCY",
    piece: "T",
    accent: "#4ade80",
    glow: "rgba(74, 222, 128, 0.25)",
    live: true,
  },
  {
    mode: "cpu",
    title: "VS CPU",
    quote: "Beat an increasingly aggressive machine.",
    detail: "3 CPU PERSONALITIES · GARBAGE WAR",
    piece: "Z",
    accent: "#fbbf24",
    glow: "rgba(251, 191, 36, 0.25)",
    live: false,
  },
  {
    mode: "multiplayer",
    title: "MULTIPLAYER",
    quote: "Send garbage. Destroy friendships.",
    detail: "ROOMS · INVITES · LIVE ATTACKS",
    piece: "O",
    accent: "#ff4fd8",
    glow: "rgba(255, 79, 216, 0.25)",
    live: false,
  },
];

export function BattleSection() {
  const router = useRouter();

  const enter = (card: BattleCard) => {
    if (card.live) {
      router.push(`/game/${createSessionId("solo")}`);
    } else {
      router.push("/play?step=mode");
    }
  };

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mb-8"
      >
        <p className="panel-title mb-2">SELECT MODE</p>
        <h2 className="font-display text-lg tracking-arcade text-[color:var(--text-hi)] sm:text-2xl">
          CHOOSE YOUR <span className="text-glow-accent-2 text-[color:var(--accent-2)]">BATTLE</span>
        </h2>
      </motion.div>

      <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {CARDS.map((card, i) => (
          <motion.button
            key={card.mode}
            type="button"
            onClick={() => enter(card)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35, delay: i * 0.07, ease: "easeOut" }}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col overflow-hidden rounded-panel border border-[color:var(--panel-border)] p-5 text-left transition-[border-color,box-shadow] duration-200 hover:border-[color:var(--card-accent)] hover:shadow-[0_0_26px_var(--card-glow)]"
            style={
              {
                background: "var(--panel-bg)",
                "--card-accent": card.accent,
                "--card-glow": card.glow,
              } as CSSProperties
            }
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
              style={{ backgroundColor: card.accent }}
              aria-hidden
            />

            <div className="mb-5 flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-md border border-[color:var(--hud-inset-border)] bg-[color:var(--hud-inset)]">
                <PiecePreview type={card.piece} cellSize={8} />
              </div>
              {card.live ? (
                <span className="flex items-center gap-1.5 text-[8px] font-semibold tracking-hud text-[color:var(--accent-4)]">
                  <span className="shadow-glow-accent-4 h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--accent-4)]" aria-hidden />
                  LIVE
                </span>
              ) : (
                <span className="rounded-sm border border-[color:var(--accent-3)] px-1.5 py-0.5 text-[8px] font-semibold tracking-hud text-[color:var(--accent-3)]">
                  SOON
                </span>
              )}
            </div>

            <p
              className="font-display text-[11px] tracking-arcade"
              style={{ color: card.accent }}
            >
              {card.title}
            </p>
            <p className="mt-2.5 text-sm font-medium leading-snug text-[color:var(--text-hi)]">
              {card.quote}
            </p>
            <p className="mt-3 text-[9px] tracking-hud text-[color:var(--text-low)]">
              {card.detail}
            </p>

            <div className="mt-6 flex items-center gap-2 border-t border-[color:var(--hud-inset-border)] pt-3.5 text-[10px] font-bold tracking-hud text-[color:var(--text-mid)] transition-colors group-hover:text-[color:var(--card-accent)]">
              {card.live ? "DROP IN" : "PREP RIG"}
              <span className="transition-transform duration-200 group-hover:translate-x-1">&gt;</span>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
