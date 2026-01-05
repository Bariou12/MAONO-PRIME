"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ExpertiseDetailHero } from "@/components/sections/expertise-detail/ExpertiseDetailHero";
import { ExpertiseDetailContext } from "@/components/sections/expertise-detail/ExpertiseDetailContext";
import { ExpertiseDetailLogos } from "@/components/sections/expertise-detail/ExpertiseDetailLogos";
import { ExpertiseDetailPartner } from "@/components/sections/expertise-detail/ExpertiseDetailPartner";
import { ExpertiseDetailMethod } from "@/components/sections/expertise-detail/ExpertiseDetailMethod";
import { ExpertiseDetailScope } from "@/components/sections/expertise-detail/ExpertiseDetailScope";
import { ExpertiseDetailStack } from "@/components/sections/expertise-detail/ExpertiseDetailStack";
import { ExpertiseDetailImpact } from "@/components/sections/expertise-detail/ExpertiseDetailImpact";
import { ExpertiseDetailTarget } from "@/components/sections/expertise-detail/ExpertiseDetailTarget";
import { ExpertiseDetailWhy } from "@/components/sections/expertise-detail/ExpertiseDetailWhy";
import { ExpertiseDetailCTA } from "@/components/sections/expertise-detail/ExpertiseDetailCTA";
import { 
  Search, 
  Layout, 
  Settings, 
  Rocket, 
  Users, 
  RefreshCcw,
  Database,
  Code2,
  Zap,
  BarChart3,
  Globe,
  ShieldCheck,
  Building2,
  Store,
  Network,
  TrendingUp,
  Cpu,
  Layers,
  FileCode2,
  Cloud
} from "lucide-react";

export default function OdooExpertisePage() {
  const methodSteps = [
    {
      title: "Analyse & Cartographie",
      description: "Nous analysons vos besoins réels et cartographions vos processus métiers existants pour identifier les leviers d'optimisation.",
      icon: Search
    },
    {
      title: "Conception de l'Architecture",
      description: "Définition d'une structure Odoo sur mesure, alignée sur vos objectifs de croissance et de performance.",
      icon: Layout
    },
    {
      title: "Configuration & Personnalisation",
      description: "Mise en place des modules standards et développement de fonctionnalités spécifiques pour répondre à vos particularités.",
      icon: Settings
    },
    {
      title: "Déploiement & Tests",
      description: "Mise en production progressive avec une phase de tests rigoureuse pour garantir la stabilité du système.",
      icon: Rocket
    },
    {
      title: "Formation des Équipes",
      description: "Accompagnement de vos collaborateurs pour assurer une adoption rapide et efficace du nouvel outil.",
      icon: Users
    },
    {
      title: "Support & Évolution",
      description: "Maintenance continue et évolutions fonctionnelles pour adapter le système à vos nouveaux besoins.",
      icon: RefreshCcw
    }
  ];

  const worldLogos = [
    { name: "Hyundai" },
    { name: "Amnesty" },
    { name: "WWF" },
    { name: "Toyota" },
    { name: "Auchan" }
  ];

  const clientLogos = [
    { name: "Kifema Capital" },
    { name: "DLC" },
    { name: "CFPA Togo" },
    { name: "La Parfumerie" },
    { name: "Ramco" }
  ];

  const scopes = [
    {
      title: "Nous intervenons sur :",
      icon: Cpu,
      items: [
        "Intégration et paramétrage Odoo",
        "Développement de modules sur mesure",
        "Automatisation des workflows métier",
        "Tableaux de bord et reporting",
        "Formation des équipes",
        "Support et évolution continue"
      ]
    },
    {
      title: "Modules & Fonctionnalités",
      icon: Layers,
      items: [
        "CRM, Ventes & Achats",
        "Stocks & Gestion d'Inventaire",
        "Comptabilité & Finance (OHADA)",
        "RH, Paie & Recrutement",
        "Portails clients & fournisseurs"
      ]
    }
  ];

  const technologies = [
    { name: "Odoo v15 - v18", icon: Globe },
    { name: "Python", icon: Code2 },
    { name: "PostgreSQL", icon: Database },
    { name: "JavaScript / OWL", icon: FileCode2 },
    { name: "Docker", icon: Layers },
    { name: "AWS / Cloud", icon: Cloud }
  ];

  const caseStudies = [
    {
      title: "Efficacité Opérationnelle",
      description: "Du grand groupe de distribution à la PME industrielle, nous transformons les processus complexes en flux fluides.",
      results: [
        "Visibilité managériale accrue",
        "Fiabilité des données centralisées",
        "Capacité de décision en temps réel"
      ]
    }
  ];

  const targets = [
    { title: "Institutions & Administrations", icon: ShieldCheck },
    { title: "PME & Grandes Entreprises", icon: Building2 },
    { title: "Organisations Multi-sites", icon: Network },
    { title: "Structures en Croissance", icon: TrendingUp }
  ];

  const reasons = [
    {
      title: "Expertise Localisée",
      description: "Une maîtrise d'Odoo parfaitement adaptée au contexte africain et aux normes OHADA.",
      icon: Globe
    },
    {
      title: "Approche Sur-mesure",
      description: "Nous ne vendons pas un logiciel, mais une solution qui s'adapte à votre manière de travailler.",
      icon: Zap
    },
    {
      title: "Vision Long Terme",
      description: "Un accompagnement qui va au-delà du déploiement pour assurer la pérennité de votre système.",
      icon: BarChart3
    }
  ];

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseDetailHero 
        tag="Expertise Technique"
        title="Intégration & développement Odoo"
        subtitle="Le système qui structure, automatise et transforme votre organisation."
        description="Nous accompagnons les organisations dans l’intégration et la personnalisation d’Odoo, un logiciel de gestion professionnel qui combine ERP, CRM et automatisation métier."
        bgText="ODOO"
      />
      
      <ExpertiseDetailContext 
        content={`Beaucoup d’organisations utilisent encore des outils dispersés : fichiers Excel, logiciels non connectés, processus manuels.\n\nRésultat : perte de temps, erreurs, manque de visibilité et difficulté à piloter l’activité.\n\nOdoo permet de centraliser l’ensemble des données et des processus dans une seule plateforme cohérente, évolutive et sécurisée.`}
      />

      <ExpertiseDetailLogos 
        title="Ils utilisent Odoo"
        subtitle="Odoo est utilisé par des milliers d’organisations à travers le monde, dans des secteurs variés et exigeants."
        logos={worldLogos}
      />

      <ExpertiseDetailPartner 
        title="Maono, partenaire Odoo enregistré au Togo"
        description="Initialement utilisatrice d’Odoo, Maono est devenue partenaire officiel en 2020. Ce choix s’est imposé naturellement grâce à la flexibilité d’Odoo et sa capacité à s’adapter aux réalités locales."
        history="Forte de cette expérience, Maono accompagne aujourd’hui des organisations de tailles et de secteurs variés dans l’intégration, le déploiement et l’évolution de leurs systèmes Odoo."
      />
      
      <ExpertiseDetailMethod steps={methodSteps} />

      <ExpertiseDetailLogos 
        title="Ils nous font confiance pour Odoo"
        logos={clientLogos}
      />
      
      <ExpertiseDetailScope scopes={scopes} />
      
      <ExpertiseDetailStack technologies={technologies} />
      
      <ExpertiseDetailImpact caseStudies={caseStudies} />
      
      <ExpertiseDetailTarget targets={targets} />
      
      <ExpertiseDetailWhy reasons={reasons} />
      
      <ExpertiseDetailCTA title="Vous souhaitez intégrer Odoo dans votre organisation ?" />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
