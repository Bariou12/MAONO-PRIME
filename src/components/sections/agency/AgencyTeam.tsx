"use client";

import { motion } from "framer-motion";

const profiles = [
  { name: "Direction", role: "Vision & Stratégie" },
  { name: "Design", role: "Expérience & Identité" },
  { name: "Engineering", role: "Systèmes & IA" },
  { name: "Labs", role: "Recherche & Futur" }
];

export function AgencyTeam() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-accent" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">
                L'Équipe
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight">
              L'humain derrière les systèmes.
            </h2>
          </div>
          <div className="text-right">
            <p className="text-4xl md:text-6xl font-display font-bold text-accent">+20</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">Experts engagés</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {profiles.map((profile, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-[3/4] bg-white/[0.02] border border-white/5 overflow-hidden rounded-2xl"
            >
              {/* Image Placeholder with color/texture */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50 group-hover:scale-110 transition-transform duration-1000" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-2xl font-display font-bold text-white mb-2">{profile.name}</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {profile.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
