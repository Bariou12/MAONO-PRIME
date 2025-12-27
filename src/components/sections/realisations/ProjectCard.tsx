"use client";

import { motion } from "framer-motion";

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    deliverables: string[];
    impact: string[];
    status: string;
    category: string;
    image?: string;
    featured?: boolean;
  };
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative grid md:grid-cols-2 gap-8 md:gap-16 items-center py-16 md:py-24 ${
        project.featured ? "border-t border-white/10" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, x: isEven ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`relative ${isEven ? "" : "md:order-2"}`}
      >
        <div className="relative aspect-[4/3] bg-secondary/50 rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-6xl md:text-8xl font-bold text-white/5">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <motion.div 
            className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          />
        </div>
        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-[60px] group-hover:bg-accent/40 transition-all duration-700" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: isEven ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={`space-y-6 ${isEven ? "" : "md:order-1"}`}
      >
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">
            {project.subtitle}
          </span>
          <h3 className="font-display text-3xl md:text-5xl font-bold mt-3 leading-tight">
            {project.title}
          </h3>
        </div>

        <p className="text-muted-foreground leading-relaxed text-lg">
          {project.description}
        </p>

        <div className="space-y-4">
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-foreground/60 mb-3">
              Maono a livré
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.deliverables.map((item, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.05 }}
                  className="px-3 py-1.5 text-xs bg-white/5 border border-white/10 rounded-full text-muted-foreground"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-foreground/60 mb-3">
              Impact
            </h4>
            <ul className="space-y-2">
              {project.impact.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.05 }}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <span className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-full ${
            project.status === "Terminé" 
              ? "bg-green-500/10 text-green-400 border border-green-500/20" 
              : "bg-accent/10 text-accent border border-accent/20"
          }`}>
            {project.status}
          </span>
        </div>
      </motion.div>
    </motion.article>
  );
}
