"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
  };
  index: number;
  onClick: () => void;
}

export function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] bg-secondary/50 rounded-2xl overflow-hidden mb-6 border border-white/5 transition-all duration-500 group-hover:border-accent/30 group-hover:scale-[1.02]">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
        
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <motion.span 
            className="font-display text-[12rem] font-bold text-white/5 group-hover:text-white/10 transition-colors duration-500 select-none"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
          >
            {project.title.charAt(0)}
          </motion.span>
        </div>

        <div className="absolute top-6 left-6 right-6 flex justify-between items-start opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          <span className="px-3 py-1 text-[8px] uppercase tracking-widest bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-white/70">
            {project.category}
          </span>
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-black">
            <ArrowUpRight size={20} />
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <span className={`px-2 py-0.5 text-[8px] uppercase tracking-wider rounded-full ${
            project.status === "Terminé" 
              ? "bg-green-500/10 text-green-400 border border-green-500/20" 
              : "bg-accent/10 text-accent border border-accent/20"
          }`}>
            {project.status}
          </span>
        </div>
      </div>

      <div className="space-y-2 px-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold">
          {project.subtitle}
        </span>
        <h3 className="font-display text-xl md:text-2xl font-bold leading-tight group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
          {project.description}
        </p>
      </div>
    </motion.article>
  );
}
