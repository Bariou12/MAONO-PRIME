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
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden bg-background">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        {/* Animated highlights */}
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" 
        />
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.2, 0.1],
            scale: [1.2, 1, 1.2],
            x: [0, -40, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" 
        />
      </div>

      {/* Background Text Overlay */}
      {bgText && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none -z-10 w-full text-center overflow-hidden">
          <motion.span
            initial={{ opacity: 0, scale: 0.8, y: 100 }}
            animate={{ opacity: 0.03, scale: 1, y: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="text-[25vw] font-bold text-accent whitespace-nowrap leading-none uppercase tracking-tighter block"
          >
            {bgText}
          </motion.span>
        </div>
      )}

      <div className="container px-6 relative z-10">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/10 text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-8 bg-white/5 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              {tag}
            </span>
          </motion.div>

          <h1 className="font-display text-5xl md:text-[7rem] font-bold tracking-tighter leading-[0.9] mb-12">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.2,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block mr-[0.2em] hover:text-accent transition-colors duration-500 cursor-default"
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
              className="max-w-2xl relative"
            >
              {/* Vertical line indicator */}
              <div className="absolute -left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent to-transparent hidden md:block" />
              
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

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
    </section>
  );
}
