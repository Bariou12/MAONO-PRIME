"use client";

import { motion } from "framer-motion";

interface ScopeItem {
  title: string;
  items: string[];
}

interface ExpertiseDetailScopeProps {
  scopes: ScopeItem[];
}

export function ExpertiseDetailScope({ scopes }: ExpertiseDetailScopeProps) {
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
            Notre Expertise Actionnable
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight max-w-4xl"
          >
            Des solutions concrètes pour des défis réels.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {scopes.map((scope, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="p-8 md:p-12 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-accent/30 transition-colors group"
            >
              <h3 className="text-2xl font-bold mb-8 group-hover:text-accent transition-colors">
                {scope.title}
              </h3>
              <ul className="space-y-4">
                {scope.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 flex-shrink-0" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
