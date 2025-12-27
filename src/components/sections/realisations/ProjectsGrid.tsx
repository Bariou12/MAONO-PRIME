"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetail } from "./ProjectDetail";

const projects = [
  {
    id: "dgov",
    title: "Digital Government Transformation",
    subtitle: "République Centrafricaine / Togo",
    description: "Automatisation de processus fiscaux et institutionnels via des systèmes Odoo interconnectés.",
    deliverables: [
      "Pipelines Odoo +100 acteurs",
      "Automatisation des flux",
      "Tableaux de bord décisionnels",
      "Formation des équipes"
    ],
    impact: [
      "Réduction des erreurs manuelles",
      "Transparence accrue",
      "Meilleure gouvernance"
    ],
    status: "En cours",
    category: "institutions"
  },
  {
    id: "alea",
    title: "ALÉA Park",
    subtitle: "Multi-Activity Business",
    description: "Plateforme unifiée de gestion d'activités sportives et événementielles.",
    deliverables: [
      "Branding complet",
      "Système Odoo",
      "Ticketing & ventes",
      "Dashboards opérationnels"
    ],
    impact: [
      "Centralisation des opérations",
      "Reporting automatisé",
      "Meilleure visibilité managériale"
    ],
    status: "Terminé",
    category: "entreprises"
  },
  {
    id: "yual",
    title: "YUAL",
    subtitle: "Application Mobile",
    description: "Application mobile de gestion simplifiée pour micro-entreprises africaines.",
    deliverables: [
      "Ventes & facturation",
      "Stocks en temps réel",
      "Comptabilité simplifiée",
      "CRM intégré"
    ],
    impact: [
      "Adoption rapide",
      "Autonomie des entrepreneurs",
      "Gain de temps opérationnel"
    ],
    status: "Terminé",
    category: "produits"
  },
  {
    id: "mji",
    title: "MJI",
    subtitle: "Application Citoyenne",
    description: "Application de signalement urbain reliant citoyens et municipalités.",
    deliverables: [
      "Application mobile",
      "Dashboard institutionnel",
      "Géolocalisation des incidents",
      "Système de suivi"
    ],
    impact: [
      "Réduction des délais d'intervention",
      "Transparence publique",
      "Optimisation des ressources"
    ],
    status: "Terminé",
    category: "produits"
  },
  {
    id: "biasa",
    title: "Clinique Biasa",
    subtitle: "Santé & Services",
    description: "Digitalisation complète des processus médicaux et administratifs.",
    deliverables: [
      "Dossiers patients",
      "Prise de rendez-vous",
      "Automatisation des flux",
      "ERP santé"
    ],
    impact: [
      "Amélioration de l'expérience patient",
      "Réduction des délais",
      "Meilleure gestion interne"
    ],
    status: "Terminé",
    category: "entreprises"
  },
  {
    id: "calebasse",
    title: "Calebasse Magazine",
    subtitle: "Édition & Storytelling",
    description: "Identité visuelle et système éditorial pour le magazine culturel africain.",
    deliverables: [
      "Identité visuelle",
      "Système graphique",
      "Narration éditoriale",
      "Supports print & digitaux"
    ],
    impact: [
      "Renforcement de l'image de marque",
      "Visibilité internationale",
      "Cohérence éditoriale"
    ],
    status: "Terminé",
    category: "branding"
  },
  {
    id: "cyberdefense",
    title: "Cyber Defense Africa",
    subtitle: "Campagnes & Identité",
    description: "Stratégie de communication et identité visuelle pour la cybersécurité africaine.",
    deliverables: [
      "Branding complet",
      "Campagnes digitales",
      "Supports corporate",
      "Guidelines"
    ],
    impact: [
      "Positionnement premium",
      "Reconnaissance sectorielle",
      "Cohérence multi-canal"
    ],
    status: "Terminé",
    category: "branding"
  },
  {
    id: "asky",
    title: "ASKY Airlines",
    subtitle: "Branding & Communication",
    description: "Accompagnement créatif et campagnes pour la compagnie aérienne panafricaine.",
    deliverables: [
      "Campagnes publicitaires",
      "Supports de communication",
      "Identité digitale",
      "Content strategy"
    ],
    impact: [
      "Visibilité accrue",
      "Engagement renforcé",
      "Image premium consolidée"
    ],
    status: "Terminé",
    category: "branding"
  }
];

interface ProjectsGridProps {
  activeFilter: string;
}

export function ProjectsGrid({ activeFilter }: ProjectsGridProps) {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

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
                onClick={() => setSelectedProject(project)}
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

      <ProjectDetail 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
