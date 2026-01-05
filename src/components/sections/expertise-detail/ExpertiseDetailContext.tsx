"use client";

import { motion } from "framer-motion";

interface ExpertiseDetailContextProps {
  content: string;
}

export function ExpertiseDetailContext({ content }: ExpertiseDetailContextProps) {
  return (
    <section className="py-24 md:py-40 bg-background relative overflow-hidden">
      <div className="container px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-8">
                Le Contexte
              </h2>
            </motion.div>
          </div>
          
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl"
            >
              <p className="text-2xl md:text-4xl text-foreground font-medium leading-tight tracking-tight whitespace-pre-line">
                {content}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
