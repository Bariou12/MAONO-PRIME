"use client";

import { motion } from "framer-motion";

export function ExpertiseCombination() {
  const expertises = [
    { name: "Stratégie", x: "20%", y: "30%" },
    { name: "Design", x: "80%", y: "25%" },
    { name: "Systèmes", x: "50%", y: "50%" },
    { name: "Développement", x: "25%", y: "75%" },
    { name: "IA", x: "75%", y: "80%" },
  ];

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              L'impact naît de la <span className="text-accent italic">combinaison.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Chez Maono, chaque expertise est conçue pour fonctionner ensemble.
              Stratégie, design, systèmes, développement et IA s’articulent pour créer des solutions cohérentes, durables et mesurables.
            </p>
          </motion.div>
        </div>

        <div className="relative aspect-video max-w-4xl mx-auto border border-white/5 rounded-[40px] bg-white/[0.02] overflow-hidden flex items-center justify-center">
          {/* Connecting Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.2 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.5 }}
              x1="50%" y1="50%" x2="20%" y2="30%"
              stroke="white" strokeWidth="1"
            />
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.2 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.7 }}
              x1="50%" y1="50%" x2="80%" y2="25%"
              stroke="white" strokeWidth="1"
            />
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.2 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 0.9 }}
              x1="50%" y1="50%" x2="25%" y2="75%"
              stroke="white" strokeWidth="1"
            />
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.2 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 1.1 }}
              x1="50%" y1="50%" x2="75%" y2="80%"
              stroke="white" strokeWidth="1"
            />
            <motion.circle
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.1 }}
              viewport={{ once: true }}
              cx="50%" cy="50%" r="20%"
              fill="none" stroke="white" strokeWidth="1" strokeDasharray="5 5"
            />
          </svg>

          {/* Nodes */}
          {expertises.map((exp, i) => (
            <motion.div
              key={exp.name}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              style={{ left: exp.x, top: exp.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
            >
              <div className="relative">
                <div className="w-4 h-4 rounded-full bg-accent group-hover:scale-150 transition-transform duration-300" />
                <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/80 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full">
                  <span className="text-xs font-bold tracking-widest uppercase">{exp.name}</span>
                </div>
                {/* Glow */}
                <div className="absolute inset-0 bg-accent/40 rounded-full blur-md -z-10 animate-pulse" />
              </div>
            </motion.div>
          ))}
          
          <div className="text-accent font-display text-4xl font-bold italic z-10 pointer-events-none">MAONO</div>
        </div>
      </div>
    </section>
  );
}
