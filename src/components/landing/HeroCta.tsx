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
        className="font-display relative w-64 rounded-md border-2 border-arcade-green bg-arcade-green/15 px-8 py-4 text-xs tracking-arcade text-arcade-green shadow-glow-green transition-colors duration-150 hover:bg-arcade-green hover:text-arcade-dark sm:w-auto sm:px-10"
      >
        [ PLAY NOW ]
      </motion.button>

      <motion.span whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.14 }}>
        <Link
          href="/play"
          className="font-display inline-block w-64 rounded-md border border-arcade-cyan/50 bg-white/[0.02] px-8 py-4 text-center text-xs tracking-arcade text-arcade-cyan transition-colors duration-150 hover:border-arcade-cyan hover:bg-arcade-cyan/10 hover:shadow-glow-cyan sm:w-auto sm:px-10"
        >
          [ CONFIGURE GAME ]
        </Link>
      </motion.span>
    </div>
  );
}
