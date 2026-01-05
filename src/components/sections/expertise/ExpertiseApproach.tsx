"use client";

import { motion } from "framer-motion";

export function ExpertiseApproach() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-12 leading-tight">
              Chez Maono, l’expertise commence par la <span className="text-accent italic">compréhension du contexte.</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <p className="text-xl text-muted-foreground leading-relaxed">
                Chaque solution est pensée pour répondre à des réalités locales, tout en intégrant des technologies robustes, évolutives et mesurables.
              </p>
              <div className="space-y-6">
                <div className="h-[1px] w-full bg-white/10" />
                <p className="text-sm uppercase tracking-widest text-muted-foreground font-bold">
                  Notre philosophie
                </p>
                <p className="text-lg font-medium">
                  Nous ne vendons pas des services isolés mais des systèmes complets qui s'adaptent et grandissent avec votre organisation.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
