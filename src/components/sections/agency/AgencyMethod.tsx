"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Analyse des besoins",
    description: "Comprendre vos enjeux, votre écosystème et vos ambitions."
  },
  {
    number: "02",
    title: "Définition de la stratégie",
    description: "Tracer une feuille de route claire et orientée résultats."
  },
  {
    number: "03",
    title: "Conception & architecture",
    description: "Bâtir des fondations solides, tant visuelles que techniques."
  },
  {
    number: "04",
    title: "Développement & intégration",
    description: "Donner vie aux concepts avec les meilleures technologies."
  },
  {
    number: "05",
    title: "Tests & formation",
    description: "Garantir la qualité et l'autonomie de vos équipes."
  },
  {
    number: "06",
    title: "Amélioration continue",
    description: "Faire évoluer vos systèmes pour maintenir l'impact."
  }
];

export function AgencyMethod() {
  return (
    <section className="py-32 bg-background relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-20">
          <div className="h-[1px] w-12 bg-accent" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">
            Méthodologie
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="text-5xl font-display font-bold text-accent/20 group-hover:text-accent/40 transition-colors mb-6">
                {step.number}
              </div>
              <h4 className="text-2xl font-display font-bold mb-4">
                {step.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
              
              <div className="absolute -left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent/50 to-transparent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
