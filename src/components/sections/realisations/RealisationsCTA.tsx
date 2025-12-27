"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function RealisationsCTA() {
  return (
    <section className="py-32 md:py-48 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/20 rounded-full blur-[200px] opacity-30" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold mb-6 block">
            Votre projet
          </span>

          <h2 className="font-display text-4xl md:text-7xl font-bold mb-8 leading-tight">
            Chaque projet est <span className="text-accent italic">unique</span>.
            <br />
            Construisons ensemble le vôtre.
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Vous avez un projet, une problématique ou une ambition digitale ?
            Parlons-en.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-background font-medium rounded-full hover:bg-accent/90 transition-all duration-300"
              >
                Démarrer un projet
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-foreground font-medium rounded-full hover:border-accent/50 hover:bg-white/5 transition-all duration-300"
              >
                Contacter Maono
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
