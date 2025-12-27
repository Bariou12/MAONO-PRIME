"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { projects, getProjectsByCategory } from "@/lib/data/projects";

interface ProjectsGridProps {
  activeFilter: string;
}

export function ProjectsGrid({ activeFilter }: ProjectsGridProps) {
  const filteredProjects = getProjectsByCategory(activeFilter);

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index} 
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-32 text-center"
          >
            <p className="text-muted-foreground">Aucun projet dans cette catégorie.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
