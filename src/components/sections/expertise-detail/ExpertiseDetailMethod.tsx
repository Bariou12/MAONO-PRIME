"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

interface Step {
  title: string;
  description: string;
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
    <section ref={containerRef} className="py-24 md:py-40 bg-zinc-950/50 relative">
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
              <div key={index} className="relative">
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-background border-2 border-accent rounded-full -translate-x-1/2 mt-2 z-10 hidden md:block" />
                
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                  <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 1 ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                    >
                      <span className="text-accent font-mono text-lg mb-4 block">0{index + 1}</span>
                      <h3 className="text-2xl md:text-3xl font-bold mb-6">{step.title}</h3>
                      <p className="text-muted-foreground text-lg leading-relaxed max-w-md ml-auto mr-auto md:ml-0 md:mr-0">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                  <div className="hidden md:block" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
