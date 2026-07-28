"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createSessionId } from "@/lib/gameConfig";

export function HeroCta() {
  const router = useRouter();

  const playNow = () => {
    router.push(`/game/${createSessionId("solo")}`);
  };

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
      <motion.button
        type="button"
        onClick={playNow}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.14 }}
        className="arcade-btn arcade-btn-primary font-display shadow-glow-accent-4 relative w-64 rounded-md border-2 border-[color:var(--accent-4)] bg-[color:var(--accent-soft)] px-8 py-4 text-xs tracking-arcade text-[color:var(--accent-4)] transition-colors duration-150 hover:bg-[color:var(--accent-4)] hover:text-[color:var(--on-accent)] sm:w-auto sm:px-10"
      >
        [ PLAY NOW ]
      </motion.button>

      <motion.span whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.14 }}>
        <Link
          href="/play"
          className="arcade-btn font-display inline-block w-64 rounded-md border border-[color:var(--accent-border)] bg-[color:var(--well)] px-8 py-4 text-center text-xs tracking-arcade text-[color:var(--accent)] transition-colors duration-150 hover:bg-[color:var(--accent-soft)] sm:w-auto sm:px-10"
        >
          [ CONFIGURE GAME ]
        </Link>
      </motion.span>
    </div>
  );
}
