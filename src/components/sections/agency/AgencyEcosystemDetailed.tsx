"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const poles = [
  {
    id: "strategy",
    name: "Maono Strategy",
    description: "Conseil stratégique et accompagnement à la transformation digitale des organisations.",
    angle: 0
  },
  {
    id: "studio",
    name: "Maono Studio",
    description: "Design d'expérience, identité de marque et interfaces haute performance.",
    angle: 90
  },
  {
    id: "systems",
    name: "Maono Systems",
    description: "Ingénierie logicielle, architecture de données et intégration de systèmes complexes.",
    angle: 180
  },
  {
    id: "labs",
    name: "Maono Labs",
    description: "Recherche et développement en Intelligence Artificielle et solutions émergentes.",
    angle: 270
  }
];

export function AgencyEcosystemDetailed() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-accent" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">
              L'Écosystème
            </span>
            <div className="h-[1px] w-12 bg-accent" />
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight max-w-3xl mx-auto">
            Une synergie de pôles experts.
          </h2>
        </div>

        <div className="relative aspect-square max-w-2xl mx-auto flex items-center justify-center">
          {/* Central Logo/Core */}
          <div className="relative z-20 w-32 h-32 rounded-full bg-accent flex items-center justify-center shadow-[0_0_50px_rgba(150,137,123,0.3)] group cursor-default">
            <span className="font-display font-bold text-2xl text-white">MAONO</span>
            
            {/* Pulsing ring */}
            <div className="absolute inset-0 rounded-full border border-accent animate-ping opacity-20" />
          </div>

          {/* Rotating Rings */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-white/5"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[15%] rounded-full border border-white/5 border-dashed"
          />

          {/* Poles */}
          {poles.map((pole) => {
            const rad = (pole.angle * Math.PI) / 180;
            const x = Math.cos(rad) * 40;
            const y = Math.sin(rad) * 40;

            return (
              <motion.div
                key={pole.id}
                className="absolute z-30"
                style={{ 
                  left: `${50 + x}%`, 
                  top: `${50 + y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onMouseEnter={() => setHovered(pole.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <motion.div
                  animate={{ 
                    scale: hovered === pole.id ? 1.2 : 1,
                    opacity: hovered && hovered !== pole.id ? 0.3 : 1
                  }}
                  className={`w-40 h-40 md:w-48 md:h-48 rounded-full border border-white/10 bg-black/50 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-colors ${
                    hovered === pole.id ? 'border-accent bg-accent/5' : ''
                  }`}
                >
                  <span className="font-display font-bold text-sm md:text-base mb-2">{pole.name}</span>
                  <AnimatePresence>
                    {hovered === pole.id && (
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="text-[10px] md:text-xs text-muted-foreground leading-relaxed"
                      >
                        {pole.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
                
                {/* Connecting Line to Center */}
                <motion.div 
                  className="absolute top-1/2 left-1/2 w-[100px] h-[1px] bg-gradient-to-r from-accent/50 to-transparent origin-left -z-10"
                  style={{ 
                    rotate: pole.angle + 180,
                    width: '40%',
                    opacity: hovered === pole.id ? 0.5 : 0.1
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
