"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ScopeItem {
  title: string;
  items: string[];
  icon?: LucideIcon;
}

interface ExpertiseDetailScopeProps {
  scopes: ScopeItem[];
}

export function ExpertiseDetailScope({ scopes }: ExpertiseDetailScopeProps) {
  return (
    <section className="py-24 md:py-40 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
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
              className="p-8 md:p-12 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-accent/30 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Icon Background */}
              {scope.icon && (
                <div className="absolute -right-8 -top-8 text-accent/5 group-hover:text-accent/10 transition-colors duration-500 pointer-events-none">
                  <scope.icon size={200} strokeWidth={1} />
                </div>
              )}

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  {scope.icon && (
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-500">
                      <scope.icon size={24} />
                    </div>
                  )}
                  <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">
                    {scope.title}
                  </h3>
                </div>
                <ul className="space-y-4">
                  {scope.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-muted-foreground group-hover:text-foreground transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 flex-shrink-0" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
