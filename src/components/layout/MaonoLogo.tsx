"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function MaonoLogo() {
  return (
    <Link href="/" className="group flex items-center gap-2">
      <div className="relative w-8 h-8 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 border-2 border-accent rounded-full"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="w-2 h-2 bg-accent rounded-full" />
      </div>
      <span className="font-display font-bold text-xl tracking-tighter uppercase group-hover:tracking-widest transition-all duration-500 ease-out">
        Maono
      </span>
    </Link>
  );
}
