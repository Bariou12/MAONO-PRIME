"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function AfricanContext() {
  return (
    <section className="bg-charcoal py-32 px-6 md:px-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-xs font-bold tracking-[0.3em] text-accent uppercase mb-8 block">
            Notre ADN
          </span>
          <h2 className="font-display text-4xl md:text-7xl font-bold tracking-tighter mb-8 leading-[0.9]">
            Conçu par l’Afrique, pour le <span className="text-accent italic">monde.</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            Nous n’adaptons pas des solutions globales à l’Afrique. Nous concevons des systèmes nés des réalités africaines, capables de rivaliser avec les meilleurs standards mondiaux.
          </p>
          <div className="flex gap-12">
            <div>
              <div className="text-4xl font-display font-bold mb-2">12+</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Pays d'intervention</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold mb-2">50+</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Experts locaux & IA</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-square rounded-full overflow-hidden border border-white/10"
        >
          <Image
            src="https://images.unsplash.com/photo-1523800503107-5bc3ba2a6f81?auto=format&fit=crop&q=80&w=1000"
            alt="African Innovation"
            fill
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
          {/* Decorative rings */}
          <div className="absolute inset-4 border border-accent/20 rounded-full animate-pulse" />
          <div className="absolute inset-12 border border-accent/10 rounded-full animate-reverse-spin" />
        </motion.div>
      </div>

      {/* Background Text Overlay */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -rotate-90 select-none pointer-events-none opacity-[0.02]">
        <span className="text-[20vw] font-display font-bold whitespace-nowrap leading-none uppercase">
          Innovation Culturelle
        </span>
      </div>
    </section>
  );
}
