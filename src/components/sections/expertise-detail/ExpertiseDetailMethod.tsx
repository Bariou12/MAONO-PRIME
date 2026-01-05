"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { LucideIcon } from "lucide-react";

interface Step {
  title: string;
  description: string;
  icon?: LucideIcon;
}

interface ExpertiseDetailMethodProps {
  steps: Step[];
}

export function ExpertiseDetailMethod({ steps }: ExpertiseDetailMethodProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section ref={containerRef} className="py-24 md:py-40 bg-zinc-950/50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container px-6">
        <div className="mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-8"
          >
            Notre Méthode
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold tracking-tight max-w-4xl"
          >
            Un accompagnement rigoureux, de l&apos;audit au déploiement.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Progress Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-accent -translate-x-1/2 hidden md:block"
          />

          <div className="space-y-24 md:space-y-40">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-background border-2 border-accent rounded-full -translate-x-1/2 mt-2 z-10 hidden md:block transition-transform duration-500 group-hover:scale-150" />
                
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                  <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 1 ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                    >
                      <div className={`flex items-center gap-4 mb-4 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                        <span className="text-accent font-mono text-lg">0{index + 1}</span>
                        {step.icon && (
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                            <step.icon size={20} />
                          </div>
                        )}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-6 group-hover:text-accent transition-colors">{step.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed max-w-md ml-auto mr-auto md:ml-0 md:mr-0 group-hover:text-foreground transition-colors">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                  <div className="hidden md:flex items-center justify-center">
                    {step.icon && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 0.1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="text-accent pointer-events-none"
                      >
                        <step.icon size={120} strokeWidth={1} />
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
