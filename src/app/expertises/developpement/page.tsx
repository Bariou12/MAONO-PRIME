"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ExpertiseDetailHero } from "@/components/sections/expertise-detail/ExpertiseDetailHero";
import { ExpertiseDetailContext } from "@/components/sections/expertise-detail/ExpertiseDetailContext";
import { ExpertiseDetailMethod } from "@/components/sections/expertise-detail/ExpertiseDetailMethod";
import { ExpertiseDetailScope } from "@/components/sections/expertise-detail/ExpertiseDetailScope";
import { ExpertiseDetailStack } from "@/components/sections/expertise-detail/ExpertiseDetailStack";
import { ExpertiseDetailImpact } from "@/components/sections/expertise-detail/ExpertiseDetailImpact";
import { ExpertiseDetailTarget } from "@/components/sections/expertise-detail/ExpertiseDetailTarget";
import { ExpertiseDetailWhy } from "@/components/sections/expertise-detail/ExpertiseDetailWhy";
import { ExpertiseDetailCTA } from "@/components/sections/expertise-detail/ExpertiseDetailCTA";
import { 
  Database, 
  Layout, 
  ShieldCheck, 
  Zap, 
  Monitor, 
  Smartphone, 
  Server, 
  Cpu, 
  Code2, 
  Activity, 
  Globe, 
  Lock, 
  Rocket, 
  Cloud,
  Terminal,
  Layers,
  Infinity,
  Gauge,
  Box,
  Braces
} from "lucide-react";

export default function DeveloppementExpertisePage() {
  const methodSteps = [
    {
      title: "Architecture & Spécifications",
      description: "Conception d'une base technique solide et choix des meilleures technologies pour répondre à vos enjeux de performance.",
      icon: Layers
    },
    {
      title: "Développement Agile",
      description: "Une approche itérative par sprints pour vous livrer de la valeur rapidement et adapter le produit en continu.",
      icon: Zap
    },
    {
      title: "Qualité & Tests",
      description: "Mise en place de tests automatisés et de revues de code rigoureuses pour garantir la stabilité et la sécurité.",
      icon: ShieldCheck
    },
    {
      title: "CI/CD & Déploiement",
      description: "Automatisation du cycle de livraison pour des déploiements fluides, rapides et sans interruption de service.",
      icon: Infinity
    },
    {
      title: "Monitoring & Maintenance",
      description: "Suivi en temps réel des performances et maintenance proactive pour assurer une disponibilité maximale.",
      icon: Activity
    }
  ];

  const scopes = [
    {
      title: "Frontend & Mobile",
      icon: Monitor,
      items: [
        "Applications Web Modernes (React/Next.js)",
        "Applications Mobiles Natives & Hybrides (Flutter)",
        "Progressive Web Apps (PWA)",
        "Interfaces administratives (Dashboards)",
        "Optimisation de la performance (Web Vitals)"
      ]
    },
    {
      title: "Backend & Infrastructure",
      icon: Server,
      items: [
        "Architectures API REST & GraphQL",
        "Microservices & Systèmes distribués",
        "Infrastructure Cloud (AWS/GCP)",
        "Sécurisation des données & Chiffrement",
        "Automatisation des flux de données"
      ]
    }
  ];

  const technologies = [
    { name: "Next.js / React", icon: Layout },
    { name: "Node.js / TS", icon: Terminal },
    { name: "Python / Go", icon: Braces },
    { name: "Flutter", icon: Smartphone },
    { name: "PostgreSQL", icon: Database },
    { name: "Docker / K8s", icon: Box },
    { name: "AWS / Cloud", icon: Cloud }
  ];

  const caseStudies = [
    {
      title: "Plateforme de Paiement Mobile",
      description: "Développement d'une infrastructure de paiement sécurisée capable de gérer des volumes de transactions importants en temps réel.",
      results: [
        "Gestion de +1M de transactions par mois",
        "Taux de disponibilité de 99.9%",
        "Temps de réponse moyen < 100ms"
      ]
    }
  ];

  const targets = [
    { title: "Entreprises Tech", icon: Cpu },
    { title: "Secteur Financier", icon: ShieldCheck },
    { title: "Startups Ambitieuses", icon: Rocket },
    { title: "Grands Comptes", icon: Globe }
  ];

  const reasons = [
    {
      title: "Excellence Technique",
      description: "Un code propre, documenté et testé, répondant aux meilleurs standards internationaux.",
      icon: Code2
    },
    {
      title: "Focus Scalabilité",
      description: "Des architectures pensées pour supporter votre croissance sans jamais faiblir.",
      icon: Gauge
    },
    {
      title: "Sécurité Native",
      description: "La protection de vos données et de vos systèmes est intégrée dès la première ligne de code.",
      icon: Lock
    }
  ];

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseDetailHero 
        tag="Expertise Ingénierie"
        title="Développement Web, Mobile & Plateformes"
        subtitle="Concevoir des solutions robustes, performantes et scalables, parfaitement adaptées aux nouveaux usages."
        description="La performance technique est le socle de la confiance numérique. Nous bâtissons des systèmes de classe mondiale pour propulser votre croissance."
        bgText="CODE"
      />
      
      <ExpertiseDetailContext 
        content={`Des systèmes lents, instables ou non sécurisés freinent votre croissance et dégradent durablement votre image de marque auprès de vos utilisateurs.\n\nChez Maono, nous ne faisons aucun compromis sur la qualité technique, garantissant des produits qui durent et qui évoluent avec vous.`}
      />
      
      <ExpertiseDetailMethod steps={methodSteps} />
      
      <ExpertiseDetailScope scopes={scopes} />
      
      <ExpertiseDetailStack technologies={technologies} />
      
      <ExpertiseDetailImpact caseStudies={caseStudies} />
      
      <ExpertiseDetailTarget targets={targets} />
      
      <ExpertiseDetailWhy reasons={reasons} />
      
      <ExpertiseDetailCTA title="Prêt à bâtir une infrastructure technologique de classe mondiale ?" />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
