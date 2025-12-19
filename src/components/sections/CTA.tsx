"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="bg-background py-48 px-6 md:px-24 text-center overflow-hidden relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-5xl md:text-9xl font-bold tracking-tighter mb-12 leading-[0.8]"
        >
          Construisons des systèmes qui <span className="text-accent italic">comptent.</span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <Button size="lg" className="rounded-full px-12 py-8 text-xl bg-accent text-white hover:bg-accent/90 transition-all group">
            Démarrer un projet
            <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="ghost" className="rounded-full px-12 py-8 text-xl border border-white/10 hover:border-accent hover:text-accent transition-all">
            Explorer le portfolio
          </Button>
        </motion.div>
      </div>

      {/* Background Decorative Element */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-accent rounded-full blur-[120px] pointer-events-none"
      />
    </section>
  );
}
