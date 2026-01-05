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

export default function StrategieExpertisePage() {
  const methodSteps = [
    {
      title: "Audit & Diagnostic",
      description: "Analyse approfondie de votre maturité digitale, de vos processus et de votre positionnement sur le marché."
    },
    {
      title: "Vision & Objectifs",
      description: "Définition d'une ambition claire et d'objectifs mesurables alignés sur votre stratégie globale."
    },
    {
      title: "Roadmap Stratégique",
      description: "Élaboration d'un plan d'action priorisé, incluant les dimensions technologiques, humaines et organisationnelles."
    },
    {
      title: "Accompagnement au Changement",
      description: "Support opérationnel pour assurer l'adoption des nouvelles pratiques et outils par vos équipes."
    },
    {
      title: "Pilotage & Optimisation",
      description: "Suivi des indicateurs de performance et ajustements continus pour garantir l'atteinte des résultats."
    }
  ];

  const scopes = [
    {
      title: "Conseil Stratégique",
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
    { name: "Design Thinking" },
    { name: "Agile / Scrum" },
    { name: "Business Intelligence" },
    { name: "Data Analytics" },
    { name: "Outils de Roadmap" },
    { name: "Frameworks de Diagnostic" }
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
    { title: "Institutions & Gouvernements" },
    { title: "Groupes Financiers" },
    { title: "Grandes Entreprises" },
    { title: "Startups en Scaling" }
  ];

  const reasons = [
    {
      title: "Vision Long Terme",
      description: "Nous ne cherchons pas des solutions temporaires, mais bâtissons des fondations durables."
    },
    {
      title: "Expertise Multidisciplinaire",
      description: "Une approche qui combine business, technologie et design pour une vision cohérente."
    },
    {
      title: "Culture de l'Impact",
      description: "Chaque recommandation est pensée pour générer une valeur mesurable et concrète."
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
      />
      
      <ExpertiseDetailContext 
        content={`Naviguer dans l'économie digitale sans boussole est un risque majeur pour toute organisation.\n\nLes défis de positionnement, d'efficience opérationnelle et d'adaptation technologique nécessitent une approche structurée et visionnaire.`}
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
