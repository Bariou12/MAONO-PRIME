"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

interface ProjectDetailProps {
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
  } | null;
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-secondary/50 border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-full text-white/70 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="w-full md:w-1/2 relative bg-secondary">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-8xl md:text-[12rem] font-bold text-white/5 select-none">
                  {project.title.charAt(0)}
                </span>
              </div>
              <div className="absolute bottom-8 left-8">
                 <span className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-full ${
                  project.status === "Terminé" 
                    ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                    : "bg-accent/10 text-accent border border-accent/20"
                }`}>
                  {project.status}
                </span>
              </div>
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar">
              <div className="space-y-8">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">
                    {project.subtitle}
                  </span>
                  <h2 className="font-display text-3xl md:text-5xl font-bold mt-4 leading-tight">
                    {project.title}
                  </h2>
                </div>

                <p className="text-muted-foreground leading-relaxed text-lg">
                  {project.description}
                </p>

                <div className="grid gap-8">
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.2em] text-foreground/60 mb-4 font-semibold">
                      Maono a livré
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((item, i) => (
                        <span
                          key={i}
                          className="px-4 py-2 text-xs bg-white/5 border border-white/10 rounded-lg text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs uppercase tracking-[0.2em] text-foreground/60 mb-4 font-semibold">
                      Impact & Résultats
                    </h4>
                    <ul className="space-y-3">
                      {project.impact.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                  <button 
                    onClick={onClose}
                    className="group flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold text-accent"
                  >
                    Fermer le projet
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
