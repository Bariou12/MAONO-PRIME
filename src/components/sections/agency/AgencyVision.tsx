"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Vision",
    content: "Faire de Maono un acteur de référence de la transformation digitale et intelligente en Afrique.",
    delay: 0.1
  },
  {
    title: "Mission",
    content: "Combiner design centré humain, systèmes intelligents et contexte africain pour créer un impact mesurable.",
    delay: 0.2
  }
];

const values = ["Créativité utile", "Excellence", "Responsabilité", "Collaboration"];

export function AgencyVision() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: item.delay }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-accent" />
                <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">
                  {item.title}
                </span>
              </div>
              <h3 className="text-3xl md:text-5xl font-display font-bold leading-tight">
                {item.content}
              </h3>
            </motion.div>
          ))}
        </div>

        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] w-12 bg-accent" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">
              Nos Valeurs
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 border border-white/5 bg-white/[0.02] rounded-2xl flex items-center justify-center text-center group transition-colors hover:border-accent/30"
              >
                <span className="text-xl font-display font-bold text-muted-foreground group-hover:text-foreground transition-colors">
                  {value}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
