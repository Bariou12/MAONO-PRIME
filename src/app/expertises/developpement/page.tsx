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

export default function DeveloppementExpertisePage() {
  const methodSteps = [
    {
      title: "Architecture & Spécifications",
      description: "Conception d'une base technique solide et choix des meilleures technologies pour répondre à vos enjeux de performance."
    },
    {
      title: "Développement Agile",
      description: "Une approche itérative par sprints pour vous livrer de la valeur rapidement et adapter le produit en continu."
    },
    {
      title: "Qualité & Tests",
      description: "Mise en place de tests automatisés et de revues de code rigoureuses pour garantir la stabilité et la sécurité."
    },
    {
      title: "CI/CD & Déploiement",
      description: "Automatisation du cycle de livraison pour des déploiements fluides, rapides et sans interruption de service."
    },
    {
      title: "Monitoring & Maintenance",
      description: "Suivi en temps réel des performances et maintenance proactive pour assurer une disponibilité maximale."
    }
  ];

  const scopes = [
    {
      title: "Frontend & Mobile",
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
    { name: "Next.js / React" },
    { name: "Node.js / TypeScript" },
    { name: "Python / Go" },
    { name: "Flutter" },
    { name: "PostgreSQL / Redis" },
    { name: "Docker / Kubernetes" },
    { name: "AWS / Google Cloud" }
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
    { title: "Entreprises Technologiques" },
    { title: "Institutions Financières" },
    { title: "Startups Ambitieuses" },
    { title: "Grands Comptes" }
  ];

  const reasons = [
    {
      title: "Excellence Technique",
      description: "Un code propre, documenté et testé, répondant aux meilleurs standards internationaux."
    },
    {
      title: "Focus Scalabilité",
      description: "Des architectures pensées pour supporter votre croissance sans jamais faiblir."
    },
    {
      title: "Sécurité Native",
      description: "La protection de vos données et de vos systèmes est intégrée dès la première ligne de code."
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
      />
      
      <ExpertiseDetailContext 
        content={`La performance technique est le socle de la confiance numérique.\n\nDes systèmes lents, instables ou non sécurisés freinent votre croissance et dégradent durablement votre image de marque auprès de vos utilisateurs.`}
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
