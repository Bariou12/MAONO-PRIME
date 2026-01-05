"use client";

import { motion } from "framer-motion";

interface Reason {
  title: string;
  description: string;
}

interface ExpertiseDetailWhyProps {
  reasons: Reason[];
}

export function ExpertiseDetailWhy({ reasons }: ExpertiseDetailWhyProps) {
  return (
    <section className="py-24 md:py-40 bg-background relative overflow-hidden">
      <div className="container px-6">
        <div className="mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-8"
          >
            Pourquoi Maono
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight max-w-4xl"
          >
            Une approche qui fait la différence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="p-8 md:p-12 rounded-3xl bg-zinc-900/30 border border-white/5 hover:border-accent/30 transition-all group"
            >
              <h3 className="text-xl md:text-2xl font-bold mb-6 group-hover:text-accent transition-colors">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed group-hover:text-foreground transition-colors">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
