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
  BarChart, 
  Target, 
  Map, 
  RefreshCw, 
  TrendingUp, 
  LineChart, 
  Users, 
  ShieldCheck, 
  Building2, 
  Rocket, 
  Globe, 
  Zap, 
  Search, 
  Compass, 
  Lightbulb, 
  Workflow, 
  Eye, 
  PieChart, 
  Briefcase,
  Layers
} from "lucide-react";

export default function StrategieExpertisePage() {
  const methodSteps = [
    {
      title: "Audit & Diagnostic",
      description: "Analyse approfondie de votre maturité digitale, de vos processus et de votre positionnement sur le marché.",
      icon: Search
    },
    {
      title: "Vision & Objectifs",
      description: "Définition d'une ambition claire et d'objectifs mesurables alignés sur votre stratégie globale.",
      icon: Target
    },
    {
      title: "Roadmap Stratégique",
      description: "Élaboration d'un plan d'action priorisé, incluant les dimensions technologiques, humaines et organisationnelles.",
      icon: Map
    },
    {
      title: "Accompagnement au Changement",
      description: "Support opérationnel pour assurer l'adoption des nouvelles pratiques et outils par vos équipes.",
      icon: RefreshCw
    },
    {
      title: "Pilotage & Optimisation",
      description: "Suivi des indicateurs de performance et ajustements continus pour garantir l'atteinte des résultats.",
      icon: TrendingUp
    }
  ];

  const scopes = [
    {
      title: "Conseil Stratégique",
      icon: Compass,
      items: [
        "Audit de maturité digitale",
        "Analyse concurrentielle & benchmark",
        "Stratégie de positionnement digital",
        "Roadmap de transformation à 3-5 ans",
        "Modélisation de business models digitaux"
      ]
    },
    {
      title: "Transformation Organisationnelle",
      icon: Workflow,
      items: [
        "Digital Workplace & Collaboration",
        "Optimisation des processus métiers",
        "Accompagnement du leadership",
        "Mise en place de cultures agiles",
        "Gouvernance des données"
      ]
    }
  ];

  const technologies = [
    { name: "Design Thinking", icon: Lightbulb },
    { name: "Agile / Scrum", icon: Zap },
    { name: "Business Intel", icon: PieChart },
    { name: "Data Analytics", icon: LineChart },
    { name: "Outils de Roadmap", icon: Map },
    { name: "Frameworks Diagnostic", icon: Search },
    { name: "Stratégie", icon: Briefcase }
  ];

  const caseStudies = [
    {
      title: "Redéfinition de la Stratégie Bancaire",
      description: "Accompagnement d'une institution financière dans sa transition vers le digital banking et l'optimisation de son expérience client.",
      results: [
        "Augmentation de 50% de l'engagement client",
        "Réduction de 30% des coûts opérationnels",
        "Lancement réussi de 3 nouveaux services digitaux"
      ]
    }
  ];

  const targets = [
    { title: "Institutions & Gouvernements", icon: ShieldCheck },
    { title: "Groupes Financiers", icon: Building2 },
    { title: "Grandes Entreprises", icon: Globe },
    { title: "Startups en Scaling", icon: Rocket }
  ];

  const reasons = [
    {
      title: "Vision Long Terme",
      description: "Nous ne cherchons pas des solutions temporaires, mais bâtissons des fondations durables.",
      icon: Eye
    },
    {
      title: "Expertise Multidisciplinaire",
      description: "Une approche qui combine business, technologie et design pour une vision cohérente.",
      icon: Layers
    },
    {
      title: "Culture de l'Impact",
      description: "Chaque recommandation est pensée pour générer une valeur mesurable et concrète.",
      icon: BarChart
    }
  ];

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseDetailHero 
        tag="Expertise Conseil"
        title="Stratégie & Transformation Digitale"
        subtitle="Définir et mettre en œuvre votre vision digitale pour un impact durable dans un monde en mutation."
        description="Naviguer dans l'économie digitale sans boussole est un risque majeur. Nous sommes votre partenaire stratégique pour une transformation réussie."
        bgText="STRAT"
      />
      
      <ExpertiseDetailContext 
        content={`Les défis de positionnement, d'efficience opérationnelle et d'adaptation technologique nécessitent une approche structurée et visionnaire.\n\nChez Maono, nous transformons les incertitudes du marché en opportunités de croissance durable par une stratégie claire et actionnable.`}
      />
      
      <ExpertiseDetailMethod steps={methodSteps} />
      
      <ExpertiseDetailScope scopes={scopes} />
      
      <ExpertiseDetailStack technologies={technologies} />
      
      <ExpertiseDetailImpact caseStudies={caseStudies} />
      
      <ExpertiseDetailTarget targets={targets} />
      
      <ExpertiseDetailWhy reasons={reasons} />
      
      <ExpertiseDetailCTA title="Besoin d'une vision claire pour votre futur digital ?" />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
