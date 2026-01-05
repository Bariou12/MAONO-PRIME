"use client";

import { motion } from "framer-motion";

interface ExpertiseDetailPartnerProps {
  title: string;
  description: string;
  history?: string;
}

export function ExpertiseDetailPartner({ title, description, history }: ExpertiseDetailPartnerProps) {
  return (
    <section className="py-24 bg-background">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-3 py-1 rounded-full border border-accent/20 text-[10px] uppercase tracking-widest text-accent font-bold mb-6">
              Partenariat Officiel
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 leading-tight">
              {title}
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>{description}</p>
              {history && <p className="italic">{history}</p>}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square md:aspect-video lg:aspect-square bg-accent/5 rounded-2xl flex items-center justify-center overflow-hidden group"
          >
            {/* Abstract Odoo Representation */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent group-hover:scale-110 transition-transform duration-1000" />
            <span className="text-6xl md:text-8xl font-display font-black text-accent opacity-20 group-hover:opacity-40 transition-opacity duration-500">
              ODOO
            </span>
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <div className="w-12 h-1 bg-accent/30" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent">Since 2020</span>
              <div className="w-12 h-1 bg-accent/30" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
