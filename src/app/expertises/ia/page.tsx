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

export default function IAExpertisePage() {
  const methodSteps = [
    {
      title: "Audit de Données & Cas d'Usage",
      description: "Identification des opportunités où l'IA peut apporter une valeur réelle et mesurable à votre organisation."
    },
    {
      title: "Expérimentation (PoC)",
      description: "Développement rapide d'une preuve de concept pour valider la faisabilité technique et l'intérêt métier."
    },
    {
      title: "Développement de Modèles",
      description: "Conception, entraînement et fine-tuning de modèles d'IA adaptés à vos données et à vos besoins spécifiques."
    },
    {
      title: "Intégration Opérationnelle",
      description: "Déploiement de l'IA au cœur de vos outils existants pour transformer vos processus de manière transparente."
    },
    {
      title: "Monitoring & Apprentissage",
      description: "Suivi des performances et ajustements continus pour garantir la pertinence et l'exactitude des résultats."
    }
  ];

  const scopes = [
    {
      title: "IA Générative & LLMs",
      items: [
        "Assistants métiers intelligents",
        "Automatisation de la rédaction de documents",
        "Analyse de sentiments & feedback client",
        "Knowledge Management intelligent",
        "Agents conversationnels avancés (RAG)"
      ]
    },
    {
      title: "Data Intelligence",
      items: [
        "Systèmes de recommandation personnalisés",
        "Analyse prédictive des ventes & stocks",
        "Structuration & Nettoyage de données massives",
        "Extraction automatique d'informations (OCR/NLP)",
        "Dashboards prédictifs"
      ]
    }
  ];

  const technologies = [
    { name: "Python" },
    { name: "OpenAI / Anthropic APIs" },
    { name: "LangChain / LlamaIndex" },
    { name: "Pinecone / Weaviate" },
    { name: "PyTorch / TensorFlow" },
    { name: "Hugging Face" },
    { name: "N8N / Zapier (Automation)" }
  ];

  const caseStudies = [
    {
      title: "Système de Recommandation E-commerce",
      description: "Implémentation d'un moteur d'IA pour personnaliser l'offre produit en temps réel selon le comportement des utilisateurs.",
      results: [
        "Augmentation de 35% du panier moyen",
        "Taux de conversion boosté de 20%",
        "Fidélisation client accrue"
      ]
    }
  ];

  const targets = [
    { title: "Entreprises Data-Driven" },
    { title: "Secteur Public & Institutions" },
    { title: "Startups Tech" },
    { title: "Organisations Médias" }
  ];

  const reasons = [
    {
      title: "IA Utile & Concrète",
      description: "Nous fuyons le gadget pour nous concentrer sur des applications qui résolvent de vrais problèmes."
    },
    {
      title: "Maîtrise des LLMs",
      description: "Une expertise pointue sur les dernières avancées en IA générative pour des solutions de pointe."
    },
    {
      title: "Éthique & Souveraineté",
      description: "Une attention particulière à la protection des données et à la transparence des algorithmes."
    }
  ];

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseDetailHero 
        tag="Expertise IA"
        title="Intelligence Artificielle Appliquée"
        subtitle="Intégrer l’IA de manière concrète et utile pour augmenter vos capacités et transformer votre expérience utilisateur."
      />
      
      <ExpertiseDetailContext 
        content={`L'Intelligence Artificielle ne doit pas être un simple gadget technologique.\n\nSans une stratégie de données claire et une application métier concrète, elle reste une promesse inexploitable. Chez Maono, nous rendons l'IA actionnable.`}
      />
      
      <ExpertiseDetailMethod steps={methodSteps} />
      
      <ExpertiseDetailScope scopes={scopes} />
      
      <ExpertiseDetailStack technologies={technologies} />
      
      <ExpertiseDetailImpact caseStudies={caseStudies} />
      
      <ExpertiseDetailTarget targets={targets} />
      
      <ExpertiseDetailWhy reasons={reasons} />
      
      <ExpertiseDetailCTA title="Prêt à exploiter le plein potentiel de l'IA pour votre organisation ?" />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
