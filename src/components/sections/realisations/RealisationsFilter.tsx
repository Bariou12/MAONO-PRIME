"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const filters = [
  { id: "all", label: "Tous" },
  { id: "institutions", label: "Institutions & Gouvernements" },
  { id: "entreprises", label: "Entreprises & Écosystèmes" },
  { id: "produits", label: "Produits & Plateformes" },
  { id: "branding", label: "Branding & Médias" },
];

interface RealisationsFilterProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function RealisationsFilter({ activeFilter, onFilterChange }: RealisationsFilterProps) {
  return (
    <section className="py-8 px-6 sticky top-20 z-30 bg-background/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 md:gap-6"
        >
          {filters.map((filter, index) => (
            <motion.button
              key={filter.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              onClick={() => onFilterChange(filter.id)}
              className={`relative px-5 py-2.5 text-sm font-medium transition-all duration-500 rounded-full ${
                activeFilter === filter.id
                  ? "text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeFilter === filter.id && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-accent rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{filter.label}</span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
