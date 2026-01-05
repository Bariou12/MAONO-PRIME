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
  Brain, 
  Search, 
  FlaskConical, 
  Code2, 
  Settings, 
  Activity, 
  Sparkles, 
  Database, 
  Cpu, 
  ShieldCheck, 
  Rocket, 
  Newspaper, 
  Bot, 
  Zap, 
  Lock,
  MessageSquare,
  FileSearch,
  LineChart,
  Network,
  Wand2
} from "lucide-react";

export default function IAExpertisePage() {
  const methodSteps = [
    {
      title: "Audit & Cas d'Usage",
      description: "Identification des opportunités où l'IA peut apporter une valeur réelle et mesurable à votre organisation.",
      icon: Search
    },
    {
      title: "Expérimentation (PoC)",
      description: "Développement rapide d'une preuve de concept pour valider la faisabilité technique et l'intérêt métier.",
      icon: FlaskConical
    },
    {
      title: "Développement de Modèles",
      description: "Conception, entraînement et fine-tuning de modèles d'IA adaptés à vos données et à vos besoins spécifiques.",
      icon: Code2
    },
    {
      title: "Intégration Opérationnelle",
      description: "Déploiement de l'IA au cœur de vos outils existants pour transformer vos processus de manière transparente.",
      icon: Settings
    },
    {
      title: "Monitoring & Apprentissage",
      description: "Suivi des performances et ajustements continus pour garantir la pertinence et l'exactitude des résultats.",
      icon: Activity
    }
  ];

  const scopes = [
    {
      title: "IA Générative & LLMs",
      icon: Bot,
      items: [
        "Assistants métiers intelligents",
        "Automatisation de la rédaction",
        "Analyse de sentiments & feedback",
        "Knowledge Management intelligent",
        "Agents conversationnels (RAG)"
      ]
    },
    {
      title: "Data Intelligence",
      icon: LineChart,
      items: [
        "Systèmes de recommandation",
        "Analyse prédictive ventes/stocks",
        "Nettoyage de données massives",
        "Extraction d'informations (OCR/NLP)",
        "Dashboards prédictifs"
      ]
    }
  ];

  const technologies = [
    { name: "Python", icon: Code2 },
    { name: "OpenAI / Anthropic", icon: Brain },
    { name: "LangChain", icon: Network },
    { name: "Pinecone / Weaviate", icon: Database },
    { name: "PyTorch", icon: Cpu },
    { name: "Hugging Face", icon: Sparkles },
    { name: "Automation", icon: Zap }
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
    { title: "Entreprises Data-Driven", icon: Database },
    { title: "Secteur Public", icon: ShieldCheck },
    { title: "Startups Tech", icon: Rocket },
    { title: "Médias", icon: Newspaper }
  ];

  const reasons = [
    {
      title: "IA Utile & Concrète",
      description: "Nous fuyons le gadget pour nous concentrer sur des applications qui résolvent de vrais problèmes.",
      icon: Wand2
    },
    {
      title: "Maîtrise des LLMs",
      description: "Une expertise pointue sur les dernières avancées en IA générative pour des solutions de pointe.",
      icon: MessageSquare
    },
    {
      title: "Éthique & Souveraineté",
      description: "Une attention particulière à la protection des données et à la transparence des algorithmes.",
      icon: Lock
    }
  ];

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseDetailHero 
        tag="Expertise IA"
        title="Intelligence Artificielle Appliquée"
        subtitle="Intégrer l’IA de manière concrète et utile pour augmenter vos capacités et transformer votre expérience."
        description="L'IA n'est pas une fin en soi, mais un accélérateur exceptionnel. Nous rendons l'intelligence artificielle actionnable pour votre business."
        bgText="AI"
      />
      
      <ExpertiseDetailContext 
        content={`L'Intelligence Artificielle ne doit pas être un simple gadget technologique.\n\nSans une stratégie de données claire et une application métier concrète, elle reste une promesse inexploitable. Chez Maono, nous construisons des ponts entre algorithmes avancés et réalité opérationnelle.`}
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
