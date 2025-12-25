"use client";

import { motion } from "framer-motion";

export function AgencyManifesto() {
  const lines = [
    "Maono n’imite pas. Maono incarne.",
    "Nous plaçons le design au cœur de la technologie, de la communication et des systèmes.",
    "Nous transformons la créativité en performance,",
    "l’identité en influence,",
    "et l’innovation en impact concret."
  ];

  return (
    <section className="py-32 bg-background relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-4">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0.2, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.8 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`text-3xl md:text-6xl font-display font-bold tracking-tight ${
                index === 0 ? "text-accent" : "text-foreground"
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
