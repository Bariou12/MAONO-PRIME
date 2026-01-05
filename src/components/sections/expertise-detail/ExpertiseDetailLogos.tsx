"use client";

import { motion } from "framer-motion";

interface Logo {
  name: string;
  url?: string;
}

interface ExpertiseDetailLogosProps {
  title: string;
  subtitle?: string;
  logos: Logo[];
  variant?: "world" | "local";
}

export function ExpertiseDetailLogos({ title, subtitle, logos, variant = "local" }: ExpertiseDetailLogosProps) {
  return (
    <section className="py-24 bg-background border-y border-white/5">
      <div className="container px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-3xl font-display font-bold mb-4"
          >
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-muted-foreground"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 opacity-60 hover:opacity-100 py-8 px-4"
            >
              <span className="text-xl font-display font-bold text-white tracking-widest uppercase">
                {logo.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
