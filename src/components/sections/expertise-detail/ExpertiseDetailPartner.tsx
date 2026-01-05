"use client";

import { motion } from "framer-motion";

interface ExpertiseDetailPartnerProps {
  title: string;
  description: string;
  history?: string;
}

export function ExpertiseDetailPartner({ title, description, history }: ExpertiseDetailPartnerProps) {
  return (
    <section className="py-24 md:py-40 bg-background relative overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      
      <div className="container px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-accent/20 text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-8 bg-accent/5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Partenariat Officiel
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-10 leading-[1.1] tracking-tight">
              {title}
            </h2>
            <div className="space-y-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
              <p>{description}</p>
              {history && (
                <div className="relative pl-8 border-l border-accent/30 py-2 italic text-foreground/80">
                  {history}
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square bg-zinc-900/50 rounded-[2.5rem] border border-white/5 flex items-center justify-center overflow-hidden group shadow-2xl shadow-black/50"
          >
            {/* Animated Background Elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent group-hover:from-accent/20 transition-all duration-1000" />
            
            {/* Animated Grid Inside Box */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:30px_30px] opacity-50" />

            <div className="relative flex flex-col items-center gap-8">
              <motion.span
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="text-[12rem] font-display font-black text-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
              >
                O
              </motion.span>
              
              <span className="text-6xl md:text-8xl font-display font-black text-white/90 group-hover:text-accent transition-colors duration-500 z-10">
                ODOO
              </span>
              
              <div className="flex items-center gap-6 z-10">
                <div className="w-16 h-[1px] bg-accent/30" />
                <div className="flex flex-col items-center">
                  <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-accent mb-1">Since</span>
                  <span className="text-2xl font-mono font-bold text-white">2020</span>
                </div>
                <div className="w-16 h-[1px] bg-accent/30" />
              </div>
            </div>

            {/* Corner Decorative Dots */}
            <div className="absolute top-8 left-8 flex gap-2">
              <div className="w-2 h-2 rounded-full bg-accent/20" />
              <div className="w-2 h-2 rounded-full bg-accent/10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
