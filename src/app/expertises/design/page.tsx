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

export default function DesignExpertisePage() {
  const methodSteps = [
    {
      title: "UX Research",
      description: "Immersion dans l'univers de vos utilisateurs pour comprendre leurs besoins, leurs freins et leurs comportements."
    },
    {
      title: "Architecture & Wireframing",
      description: "Structuration de l'information et conception des parcours utilisateurs sans distraction visuelle."
    },
    {
      title: "UI Design & Branding",
      description: "Création d'une interface visuelle forte, cohérente et mémorable, alignée sur votre identité."
    },
    {
      title: "Prototypage & Tests",
      description: "Réalisation de prototypes interactifs pour tester et valider les concepts avant le développement."
    },
    {
      title: "Design System",
      description: "Mise en place d'une bibliothèque de composants réutilisables pour garantir la cohérence et la scalabilité."
    }
  ];

  const scopes = [
    {
      title: "Product Design",
      items: [
        "UX Research & Personas",
        "Interfaces Web & Mobiles",
        "Plateformes SaaS complexes",
        "Dashboards & Visualisation de données",
        "Audits d'utilisabilité"
      ]
    },
    {
      title: "Design Créatif & Brand",
      items: [
        "Identité visuelle & Logo",
        "Direction artistique digitale",
        "Motion design & Micro-interactions",
        "Iconographie & Illustrations sur mesure",
        "Design de présentation premium"
      ]
    }
  ];

  const technologies = [
    { name: "Figma" },
    { name: "Adobe Creative Cloud" },
    { name: "Framer" },
    { name: "Principle" },
    { name: "Rive" },
    { name: "Spline (3D)" }
  ];

  const caseStudies = [
    {
      title: "Optimisation d'une Plateforme Santé",
      description: "Refonte complète de l'expérience utilisateur pour une application de télémédecine visant à simplifier le parcours patient.",
      results: [
        "Augmentation de 120% du taux de complétion",
        "Réduction de 25% du taux d'attrition",
        "Temps moyen de prise de RDV divisé par 3"
      ]
    }
  ];

  const targets = [
    { title: "Startups & Scaleups" },
    { title: "Éditeurs de Logiciels" },
    { title: "Marques Premium" },
    { title: "Plateformes E-commerce" }
  ];

  const reasons = [
    {
      title: "Esthétique & Fonctionnalité",
      description: "Nous ne choisissons pas entre le beau et l'utile. Nous fusionnons les deux."
    },
    {
      title: "Focus Utilisateur Africain",
      description: "Une compréhension fine des usages et des contraintes spécifiques du marché continental."
    },
    {
      title: "Design Durable",
      description: "Des interfaces pensées pour durer, faciles à maintenir et à faire évoluer."
    }
  ];

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseDetailHero 
        tag="Expertise Design"
        title="UX/UI & Design Créatif"
        subtitle="Le design comme levier de performance, d’identité et d’adoption pour vos systèmes digitaux."
      />
      
      <ExpertiseDetailContext 
        content={`Un produit technologiquement puissant sans une expérience utilisateur fluide et engageante reste sous-utilisé.\n\nChez Maono, le design n'est pas un vernis esthétique, mais un outil stratégique pour résoudre des problèmes complexes et créer de la valeur.`}
      />
      
      <ExpertiseDetailMethod steps={methodSteps} />
      
      <ExpertiseDetailScope scopes={scopes} />
      
      <ExpertiseDetailStack technologies={technologies} />
      
      <ExpertiseDetailImpact caseStudies={caseStudies} />
      
      <ExpertiseDetailTarget targets={targets} />
      
      <ExpertiseDetailWhy reasons={reasons} />
      
      <ExpertiseDetailCTA title="Envie de transformer votre idée en une expérience mémorable ?" />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
