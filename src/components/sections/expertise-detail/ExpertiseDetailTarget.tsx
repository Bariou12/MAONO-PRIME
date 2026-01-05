"use client";

import { motion } from "framer-motion";

interface Target {
  title: string;
}

interface ExpertiseDetailTargetProps {
  targets: Target[];
}

export function ExpertiseDetailTarget({ targets }: ExpertiseDetailTargetProps) {
  return (
    <section className="py-24 md:py-40 bg-zinc-950/50 relative overflow-hidden">
      <div className="container px-6">
        <div className="mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-8"
          >
            Pour qui
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight max-w-4xl"
          >
            Une expertise adaptée à vos enjeux.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {targets.map((target, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-center group hover:bg-white/10 transition-colors"
            >
              <h3 className="text-xl font-bold group-hover:text-accent transition-colors">
                {target.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
