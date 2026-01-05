"use client";

import { motion } from "framer-motion";

interface CaseStudy {
  title: string;
  description: string;
  results: string[];
}

interface ExpertiseDetailImpactProps {
  caseStudies: CaseStudy[];
}

export function ExpertiseDetailImpact({ caseStudies }: ExpertiseDetailImpactProps) {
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
            Impact Réel
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight max-w-4xl"
          >
            La preuve par les résultats.
          </motion.p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="p-12 rounded-[2rem] bg-zinc-900/30 border border-white/5 relative overflow-hidden group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-6 group-hover:text-accent transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    {study.description}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm uppercase tracking-wider text-accent font-bold mb-6">Impact Mesuré</h4>
                  <ul className="space-y-4">
                    {study.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="text-accent">→</span>
                        <span className="text-lg font-medium">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Decorative gradient */}
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-accent/5 rounded-full blur-[80px] group-hover:bg-accent/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
