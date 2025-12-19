"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Institutions & Gouvernements",
    description: "Systèmes de gouvernance digitale et plateformes citoyennes à fort impact.",
    color: "bg-charcoal",
  },
  {
    title: "Entreprises & Écosystèmes",
    description: "Transformation radicale des processus métiers par l'IA et le design.",
    color: "bg-charcoal/80",
  },
  {
    title: "Produits & Plateformes",
    description: "Conception de produits digitaux scalables et centrés sur l'expérience utilisateur.",
    color: "bg-charcoal/60",
  },
  {
    title: "Culture, Médias & Marques",
    description: "Narration immersive et identités digitales pour les leaders d'opinion.",
    color: "bg-charcoal/40",
  },
];

export function Services() {
  return (
    <section id="realisations" className="bg-background py-32 px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-7xl font-bold tracking-tighter mb-8 uppercase">
              Ce que nous <span className="text-accent">construisons</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Nous ne délivrons pas des services, nous bâtissons des systèmes résilients qui redéfinissent les standards de performance.
            </p>
          </div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold pb-2 border-b border-accent">
            Expertise & Impact
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 0.98 }}
              className={`group relative h-[400px] p-12 flex flex-col justify-between border border-white/5 transition-all duration-700 ease-out overflow-hidden ${service.color}`}
            >
              <div className="relative z-10 flex justify-between items-start">
                <span className="text-xs font-bold tracking-widest text-muted-foreground">0{i + 1}</span>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5 group-hover:text-white transition-colors" />
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-6 group-hover:text-accent transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-500 max-w-sm">
                  {service.description}
                </p>
              </div>

              {/* Decorative background element */}
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/20 transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
