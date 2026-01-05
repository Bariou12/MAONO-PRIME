"use client";

import { motion } from "framer-motion";

interface Tech {
  name: string;
}

interface ExpertiseDetailStackProps {
  technologies: Tech[];
}

export function ExpertiseDetailStack({ technologies }: ExpertiseDetailStackProps) {
  return (
    <section className="py-24 md:py-40 bg-zinc-950 relative overflow-hidden">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-8"
            >
              Technologies & Stack
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-8"
            >
              Une base technique robuste et évolutive.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              Nous sélectionnons les meilleures technologies pour garantir la performance, la sécurité et la scalabilité de vos solutions.
            </motion.p>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap gap-4">
              {technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-accent/50 transition-colors"
                >
                  <span className="text-xl font-medium">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
