"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const PILLARS = [
  {
    id: "strategy",
    title: "Stratégie & Transformation Digitale",
    href: "/expertises/strategie",
    description: "Nous accompagnons les organisations dans la définition et la mise en œuvre de leur stratégie digitale, en alignant vision, objectifs business et technologies.",
    items: [
      "Audit digital et diagnostic stratégique",
      "Roadmap de transformation digitale",
      "Positionnement digital et organisationnel",
      "Accompagnement au changement"
    ],
    color: "bg-blue-500/10"
  },
  {
    id: "design",
    title: "UX/UI & Design Créatif",
    href: "/expertises/design",
    description: "Le design est chez Maono un levier de performance, d’identité et d’adoption des systèmes digitaux.",
    items: [
      "UX research & design thinking",
      "UI design & design systems",
      "Branding & identité visuelle",
      "Direction artistique & motion design"
    ],
    color: "bg-purple-500/10"
  },
  {
    id: "odoo",
    title: "Odoo & Systèmes d’Entreprise",
    href: "/expertises/odoo",
    description: "Maono est spécialisée dans l’intégration d’Odoo ERP pour automatiser, centraliser et optimiser les processus métiers.",
    items: [
      "Intégration et personnalisation Odoo",
      "Automatisation des processus métier",
      "Développement de modules sur mesure",
      "Intégration API et systèmes tiers",
      "Formation et support continu"
    ],
    color: "bg-emerald-500/10"
  },
  {
    id: "dev",
    title: "Développement Web, Mobile & Plateformes",
    href: "/expertises/developpement",
    description: "Nous concevons des applications et plateformes robustes, scalables et adaptées aux usages africains.",
    items: [
      "Développement web & mobile (React, Flutter, Node.js)",
      "APIs sécurisées et performantes",
      "Architectures cloud",
      "Automatisation des flux de données"
    ],
    color: "bg-orange-500/10"
  },
  {
    id: "ai",
    title: "Intelligence Artificielle Appliquée",
    href: "/expertises/ia",
    description: "Maono intègre l’IA de manière concrète et utile pour améliorer la prise de décision, l’automatisation et l’expérience utilisateur.",
    items: [
      "IA générative & assistants métiers",
      "Systèmes de recommandation",
      "Analyse et structuration de données",
      "Knowledge systems & automatisation intelligente"
    ],
    color: "bg-accent/10"
  }
];

export function ExpertisePillars() {
  return (
    <section className="py-20 bg-background">
      <div className="container px-6">
        <div className="space-y-32">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Number & Title Side */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-accent font-mono text-sm font-bold">0{index + 1}</span>
                    <div className="h-[1px] w-12 bg-accent/30" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight group-hover:text-accent transition-colors duration-500">
                    {pillar.title}
                  </h3>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                    {pillar.description}
                  </p>
                  <Link href={pillar.href}>
                    <motion.div 
                      whileHover={{ x: 10 }}
                      className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white cursor-pointer group/link"
                    >
                      Découvrir l&apos;expertise
                      <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    </motion.div>
                  </Link>
                </div>

                {/* List Side */}
                <div className="lg:col-span-7">
                  <div className={`p-8 md:p-12 rounded-3xl border border-white/5 ${pillar.color} backdrop-blur-sm relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    
                    <h4 className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-bold mb-10">Ce que nous faisons</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                      {pillar.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                          <span className="text-lg text-white/90 leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
