"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ExpertiseDetailCTAProps {
  title: string;
}

export function ExpertiseDetailCTA({ title }: ExpertiseDetailCTAProps) {
  return (
    <section className="py-24 md:py-40 bg-zinc-950 relative overflow-hidden">
      <div className="container px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-6xl font-display font-bold tracking-tight mb-12">
            {title}
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/contact"
              className="group relative px-8 py-4 bg-accent text-accent-foreground rounded-full font-bold overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Démarrer un projet
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            
            <Link 
              href="/realisations"
              className="group px-8 py-4 border border-white/10 hover:border-accent/50 rounded-full font-bold transition-all"
            >
              Voir nos réalisations
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -z-0" />
    </section>
  );
}
