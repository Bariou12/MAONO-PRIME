"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ExpertiseCTA() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container px-6">
        <div className="max-w-5xl mx-auto rounded-[40px] bg-accent p-12 md:p-24 text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-12 leading-tight">
              Découvrez comment nos expertises se traduisent en projets concrets.
            </h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link href="/realisations">
                <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-white text-accent hover:bg-white/90 transition-all group shadow-xl">
                  Voir nos réalisations
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="rounded-full px-10 py-7 text-lg border-white/20 text-white hover:bg-white/10">
                  Démarrer un projet
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
