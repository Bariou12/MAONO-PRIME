"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const pillars = [
  {
    name: "Maono Strategy",
    description: "Intelligence stratégique et prospective pour anticiper les mutations technologiques et sociales.",
    pos: "top-0 left-1/2 -translate-x-1/2",
  },
  {
    name: "Maono Studio",
    description: "Design d'excellence et narration visuelle pour des expériences de marque mémorables.",
    pos: "top-1/2 right-0 -translate-y-1/2",
  },
  {
    name: "Maono Systems",
    description: "Architecture logicielle et intégration d'IA pour des systèmes automatisés et performants.",
    pos: "bottom-0 left-1/2 -translate-x-1/2",
  },
  {
    name: "Maono Labs",
    description: "R&D appliquée et exploration des nouvelles frontières technologiques africaines.",
    pos: "top-1/2 left-0 -translate-y-1/2",
  },
];

export function Ecosystem() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="ecosysteme" className="bg-charcoal py-32 px-6 md:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="font-display text-4xl md:text-7xl font-bold tracking-tighter mb-8 uppercase">
            L’Écosystème <span className="text-accent">Maono</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Un système vivant de pôles d'expertise interconnectés pour une approche holistique de l'innovation.
          </p>
        </div>

        <div className="relative aspect-square max-w-2xl mx-auto flex items-center justify-center">
          {/* Central Core */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border border-accent/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-12 border border-accent/10 rounded-full"
          />
          
          <div className="relative z-10 w-32 h-32 bg-accent rounded-full flex items-center justify-center text-white font-display font-bold text-xl tracking-tighter">
            MAONO
          </div>

          {/* Pillars */}
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={`absolute ${pillar.pos} group cursor-pointer`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col items-center">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`w-4 h-4 rounded-full border-2 border-accent transition-colors duration-500 ${
                    active === i ? "bg-accent" : "bg-transparent"
                  }`}
                />
                <h4 className={`mt-4 font-display font-bold uppercase tracking-widest text-sm transition-colors duration-500 ${
                  active === i ? "text-accent" : "text-foreground"
                }`}>
                  {pillar.name}
                </h4>
              </div>

              {/* Description Popover */}
              {active === i && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-background/90 backdrop-blur-xl p-6 border border-white/10 rounded-2xl z-20 text-center"
                >
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}

          {/* Connection Lines (Visual only) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <line x1="50%" y1="0" x2="50%" y2="100%" stroke="var(--color-accent)" strokeWidth="0.5" strokeDasharray="4 4" />
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="var(--color-accent)" strokeWidth="0.5" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>
    </section>
  );
}
