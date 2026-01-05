"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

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
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-accent/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-accent/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/20 rounded-full" />
      </div>

      <div className="container px-6 relative z-10">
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
              className="p-8 md:p-16 rounded-[2.5rem] bg-zinc-900/40 border border-white/5 relative overflow-hidden group shadow-2xl"
            >
              {/* Background Glow */}
              <div className="absolute -right-20 -top-20 w-96 h-96 bg-accent/5 rounded-full blur-[100px] group-hover:bg-accent/10 transition-all duration-1000" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-[1px] bg-accent" />
                    <span className="text-accent font-mono uppercase tracking-widest text-xs">Cas d&apos;usage</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-8 leading-tight group-hover:text-accent transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
                    {study.description}
                  </p>
                </div>
                
                <div className="lg:col-span-5 bg-white/5 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-white/10 group-hover:border-accent/30 transition-all duration-500">
                  <div className="flex items-center justify-between mb-8">
                    <h4 className="text-sm uppercase tracking-[0.2em] text-accent font-bold">Impact Mesuré</h4>
                    <CheckCircle2 className="text-accent/50" size={20} />
                  </div>
                  <ul className="space-y-6">
                    {study.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-4 group/item">
                        <div className="mt-1.5 p-0.5 rounded-full bg-accent/20 group-hover/item:bg-accent transition-colors">
                          <ArrowRight size={14} className="text-accent group-hover/item:text-white transition-colors" />
                        </div>
                        <span className="text-lg font-medium text-foreground/90 group-hover/item:text-white transition-colors">
                          {result}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Decorative graphic element */}
              <div className="absolute bottom-0 left-0 p-8 opacity-10 pointer-events-none">
                <div className="flex gap-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [20, 40, 20] }}
                      transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                      className="w-1.5 bg-accent rounded-full" 
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
