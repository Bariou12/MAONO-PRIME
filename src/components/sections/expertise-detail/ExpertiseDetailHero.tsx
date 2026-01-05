"use client";

import { motion } from "framer-motion";

interface ExpertiseDetailHeroProps {
  title: string;
  subtitle: string;
  tag: string;
  description?: string;
  bgText?: string;
}

export function ExpertiseDetailHero({ title, subtitle, tag, description, bgText }: ExpertiseDetailHeroProps) {
  const words = title.split(" ");

  return (
    <section className="relative min-h-[80vh] flex items-center pt-32 pb-20 overflow-hidden bg-background">
      {/* Background Text Overlay */}
      {bgText && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none -z-10 w-full text-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.03, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="text-[25vw] font-bold text-accent whitespace-nowrap leading-none uppercase tracking-tighter"
          >
            {bgText}
          </motion.span>
        </div>
      )}

      <div className="container px-6 relative z-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-8">
              {tag}
            </span>
          </motion.div>

          <h1 className="font-display text-5xl md:text-[6rem] font-bold tracking-tighter leading-[0.9] mb-12">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.2,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block mr-[0.2em]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <div className="flex flex-col md:flex-row md:items-end gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="text-xl md:text-3xl text-white leading-tight font-medium mb-8">
                {subtitle}
              </p>
              {description && (
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {description}
                </p>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/2 h-full pointer-events-none -z-10 opacity-30">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
    </section>
  );
}
