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

export default function OdooExpertisePage() {
  const methodSteps = [
    {
      title: "Analyse & Cartographie",
      description: "Nous analysons vos besoins réels et cartographions vos processus métiers existants pour identifier les leviers d'optimisation."
    },
    {
      title: "Conception de l'Architecture",
      description: "Définition d'une structure Odoo sur mesure, alignée sur vos objectifs de croissance et de performance."
    },
    {
      title: "Configuration & Personnalisation",
      description: "Mise en place des modules standards et développement de fonctionnalités spécifiques pour répondre à vos particularités."
    },
    {
      title: "Déploiement & Tests",
      description: "Mise en production progressive avec une phase de tests rigoureuse pour garantir la stabilité du système."
    },
    {
      title: "Formation des Équipes",
      description: "Accompagnement de vos collaborateurs pour assurer une adoption rapide et efficace du nouvel outil."
    },
    {
      title: "Support & Évolution",
      description: "Maintenance continue et évolutions fonctionnelles pour adapter le système à vos nouveaux besoins."
    }
  ];

  const scopes = [
    {
      title: "Modules & Fonctionnalités",
      items: [
        "CRM, Ventes & Achats",
        "Stocks & Gestion d'Inventaire",
        "Comptabilité & Finance (OHADA)",
        "RH, Paie & Recrutement",
        "Reporting & Tableaux de bord BI"
      ]
    },
    {
      title: "Développements Spécifiques",
      items: [
        "Modules métiers sur mesure",
        "Intégrations API (Paiement mobile, SMS)",
        "Connecteurs E-commerce",
        "Automatisation avancée des workflows",
        "Portails clients & fournisseurs"
      ]
    }
  ];

  const technologies = [
    { name: "Odoo v15 - v18" },
    { name: "Python" },
    { name: "PostgreSQL" },
    { name: "JavaScript / OWL" },
    { name: "XML / QWeb" },
    { name: "Docker" },
    { name: "AWS / Cloud" }
  ];

  const caseStudies = [
    {
      title: "Transformation Digitale Institutionnelle",
      description: "Mise en place d’un système Odoo interconnecté pour automatiser les déclarations fiscales et améliorer la transparence d'une institution publique.",
      results: [
        "Réduction de 40% des erreurs manuelles",
        "Meilleure gouvernance des données",
        "Visibilité financière en temps réel"
      ]
    }
  ];

  const targets = [
    { title: "Institutions & Gouvernements" },
    { title: "PME & Grandes Entreprises" },
    { title: "Organisations Multi-sites" },
    { title: "Startups en Croissance" }
  ];

  const reasons = [
    {
      title: "Expertise Localisée",
      description: "Une maîtrise d'Odoo parfaitement adaptée au contexte africain et aux normes OHADA."
    },
    {
      title: "Approche Sur-mesure",
      description: "Nous ne vendons pas un logiciel, mais une solution qui s'adapte à votre manière de travailler."
    },
    {
      title: "Accompagnement Complet",
      description: "De l'analyse stratégique à la formation finale, nous sommes vos partenaires de transformation."
    }
  ];

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseDetailHero 
        tag="Expertise Technique"
        title="Intégration Odoo & Systèmes d’Entreprise"
        subtitle="Automatiser, centraliser et piloter vos processus métiers grâce à des systèmes ERP intelligents et évolutifs."
      />
      
      <ExpertiseDetailContext 
        content={`De nombreuses organisations africaines utilisent encore des processus manuels, fragmentés ou non connectés.\n\nCela entraîne des pertes de temps, des erreurs, un manque de visibilité et une difficulté à prendre des décisions fiables.`}
      />
      
      <ExpertiseDetailMethod steps={methodSteps} />
      
      <ExpertiseDetailScope scopes={scopes} />
      
      <ExpertiseDetailStack technologies={technologies} />
      
      <ExpertiseDetailImpact caseStudies={caseStudies} />
      
      <ExpertiseDetailTarget targets={targets} />
      
      <ExpertiseDetailWhy reasons={reasons} />
      
      <ExpertiseDetailCTA title="Vous souhaitez automatiser et structurer vos processus métiers ?" />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
