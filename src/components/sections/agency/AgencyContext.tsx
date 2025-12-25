"use client";

import { motion } from "framer-motion";

export function AgencyContext() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="space-y-12"
        >
          <div className="space-y-8">
            <p className="text-2xl md:text-4xl font-light leading-tight text-foreground/90">
              La digitalisation est aujourd’hui un levier majeur de transformation en Afrique.
            </p>
            <p className="text-2xl md:text-4xl font-light leading-tight text-foreground/60 italic">
              Pourtant, de nombreuses organisations peinent encore à structurer leurs systèmes, automatiser leurs processus et exploiter pleinement les nouvelles technologies.
            </p>
          </div>
          
          <div className="h-[1px] w-24 bg-accent" />
          
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">
            Maono est née pour répondre à ce défi.
          </h2>
        </motion.div>
      </div>

      {/* Subtle background detail */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] select-none pointer-events-none">
        <span className="text-[20rem] font-display font-bold tracking-tighter leading-none">
          CONTEXTE
        </span>
      </div>
    </section>
  );
}
