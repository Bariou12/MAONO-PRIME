"use client";

import { motion } from "framer-motion";

export function AgencyHero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background pt-20">
      <div className="relative z-10 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-[10px] uppercase tracking-[0.4em] text-accent font-bold mb-6">
            Identité de l'agence
          </span>
          <h1 className="font-display text-5xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 text-balance">
            Une agence digitale, <br />
            <span className="text-accent italic">créative</span> et technologique.
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto font-medium leading-relaxed"
        >
          Maono accompagne les institutions, entreprises et organisations africaines dans leur transformation digitale, en combinant design centré humain, systèmes intelligents et intelligence artificielle.
        </motion.p>
      </div>

      {/* Background visual element - Subtle grain/glow */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px]" />
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Inspiration</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  );
}
