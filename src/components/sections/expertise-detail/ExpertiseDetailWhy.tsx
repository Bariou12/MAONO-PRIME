"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface Reason {
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface ExpertiseDetailWhyProps {
  reasons: Reason[];
}

export function ExpertiseDetailWhy({ reasons }: ExpertiseDetailWhyProps) {
  return (
    <section className="py-24 md:py-40 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      
      <div className="container px-6">
        <div className="mb-24 text-center">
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
            className="text-3xl md:text-5xl font-display font-bold tracking-tight max-w-4xl mx-auto"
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
              className="p-8 md:p-12 rounded-3xl bg-zinc-900/30 border border-white/5 hover:border-accent/30 transition-all group relative overflow-hidden"
            >
              {reason.icon && (
                <div className="mb-8 w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                  <reason.icon size={28} />
                </div>
              )}
              
              <h3 className="text-xl md:text-2xl font-bold mb-6 group-hover:text-accent transition-colors">
                {reason.title}
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed group-hover:text-foreground transition-colors">
                {reason.description}
              </p>

              {/* Decorative corner element */}
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-2 h-2 bg-accent rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
