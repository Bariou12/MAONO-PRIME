"use client";

import { motion } from "framer-motion";
import { Landmark, Building2, Rocket, Newspaper } from "lucide-react";

const TARGETS = [
  {
    title: "Institutions & Gouvernements",
    icon: Landmark,
  },
  {
    title: "Entreprises & Organisations",
    icon: Building2,
  },
  {
    title: "Startups & Produits Digitaux",
    icon: Rocket,
  },
  {
    title: "Médias & Marques",
    icon: Newspaper,
  },
];

export function ExpertiseTarget() {
  return (
    <section className="py-32 bg-background border-t border-white/5">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold"
          >
            Pour qui nous travaillons
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TARGETS.map((target, i) => (
            <motion.div
              key={target.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors group text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                <target.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold leading-tight">{target.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
