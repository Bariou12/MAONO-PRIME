export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  deliverables: string[];
  impact: string[];
  status: "Terminé" | "En cours";
  category: "institutions" | "entreprises" | "produits" | "branding";
  year: string;
  client?: string;
  location?: string;
  duration?: string;
  technologies?: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  mainImage: string;
  gallery?: string[];
  nextProject?: string;
  prevProject?: string;
}

export const projects: Project[] = [
  {
    id: "dgov",
    slug: "digital-government-transformation",
    title: "Digital Government Transformation",
    subtitle: "République Centrafricaine / Togo",
    description: "Automatisation de processus fiscaux et institutionnels via des systèmes Odoo interconnectés.",
    fullDescription: "Un projet ambitieux de transformation numérique gouvernementale visant à moderniser les processus fiscaux et institutionnels. Maono a conçu et déployé des systèmes Odoo interconnectés permettant une gestion transparente et efficace des flux de données entre plus de 100 acteurs institutionnels. Cette initiative représente une avancée majeure dans la digitalisation des services publics en Afrique centrale.",
    deliverables: [
      "Pipelines Odoo connectant +100 acteurs institutionnels",
      "Automatisation complète des flux de données",
      "Tableaux de bord décisionnels en temps réel",
      "Formation approfondie des équipes gouvernementales",
      "Documentation technique et guides utilisateurs",
      "Support et maintenance continue"
    ],
    impact: [
      "Réduction de 60% des erreurs manuelles",
      "Transparence accrue dans la gestion publique",
      "Amélioration significative de la gouvernance",
      "Accélération des processus administratifs",
      "Économies substantielles sur les coûts opérationnels"
    ],
    status: "En cours",
    category: "institutions",
    year: "2023-2024",
    client: "Gouvernements RCA & Togo",
    location: "Bangui, Lomé",
    duration: "18 mois",
    technologies: ["Odoo", "PostgreSQL", "Python", "Docker", "AWS"],
    mainImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop"
    ],
    nextProject: "alea-park",
    prevProject: "asky-airlines"
  },
  {
    id: "alea",
    slug: "alea-park",
    title: "ALÉA Park",
    subtitle: "Multi-Activity Business",
    description: "Plateforme unifiée de gestion d'activités sportives et événementielles.",
    fullDescription: "ALÉA Park est un complexe multi-activités nécessitant une solution de gestion intégrée et performante. Maono a développé une plateforme complète combinant branding, système de gestion Odoo et dashboards opérationnels. Cette solution permet une centralisation totale des opérations, du ticketing à la gestion financière, offrant une visibilité managériale sans précédent.",
    deliverables: [
      "Identité visuelle et branding complet",
      "Système Odoo personnalisé",
      "Module de ticketing et gestion des ventes",
      "Gestion financière intégrée",
      "Dashboards opérationnels temps réel",
      "Application de réservation en ligne"
    ],
    impact: [
      "Centralisation de 100% des opérations",
      "Reporting automatisé hebdomadaire",
      "Visibilité managériale améliorée de 80%",
      "Réduction du temps de traitement de 50%",
      "Satisfaction client augmentée"
    ],
    status: "Terminé",
    category: "entreprises",
    year: "2023",
    client: "ALÉA Park",
    location: "Lomé, Togo",
    duration: "8 mois",
    technologies: ["Odoo", "React", "Node.js", "PostgreSQL"],
    mainImage: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526676023601-d57585189998?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop"
    ],
    nextProject: "yual",
    prevProject: "digital-government-transformation"
  },
  {
    id: "yual",
    slug: "yual",
    title: "YUAL",
    subtitle: "Application Mobile",
    description: "Application mobile de gestion simplifiée pour micro-entreprises africaines.",
    fullDescription: "YUAL est né de la volonté de démocratiser l'accès aux outils de gestion pour les micro-entreprises africaines. Cette application mobile intuitive offre une suite complète de fonctionnalités : gestion des ventes, facturation, suivi des stocks en temps réel, comptabilité simplifiée et CRM intégré. Conçue pour être accessible même avec une connexion internet limitée, YUAL accompagne les entrepreneurs dans leur croissance quotidienne.",
    deliverables: [
      "Application mobile iOS et Android",
      "Module de ventes et facturation",
      "Gestion des stocks en temps réel",
      "Comptabilité simplifiée automatisée",
      "CRM intégré avec suivi clients",
      "Mode hors-ligne synchronisé",
      "Tableau de bord analytique"
    ],
    impact: [
      "Adoption par +5000 entrepreneurs",
      "Gain de temps opérationnel de 70%",
      "Autonomie financière des utilisateurs",
      "Réduction des pertes de stock de 40%",
      "Amélioration de la relation client"
    ],
    status: "Terminé",
    category: "produits",
    year: "2022-2023",
    client: "Produit Maono",
    location: "Afrique de l'Ouest",
    duration: "12 mois",
    technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
    testimonial: {
      quote: "YUAL a transformé ma façon de gérer mon commerce. Je sais exactement où j'en suis financièrement chaque jour.",
      author: "Aminata K.",
      role: "Commerçante, Lomé"
    },
    mainImage: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512428559083-a40113dbb955?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bbbda50a13af?q=80&w=2070&auto=format&fit=crop"
    ],
    nextProject: "mji",
    prevProject: "alea-park"
  },
  {
    id: "mji",
    slug: "mji",
    title: "MJI",
    subtitle: "Application Citoyenne",
    description: "Application de signalement urbain reliant citoyens et municipalités.",
    fullDescription: "MJI révolutionne la relation entre citoyens et municipalités en offrant une plateforme de signalement urbain intuitive et efficace. Les citoyens peuvent signaler des incidents (voirie, éclairage, propreté) géolocalisés, tandis que les municipalités disposent d'un dashboard complet pour traiter et suivre chaque signalement. Cette solution améliore la réactivité des services municipaux et renforce la confiance des citoyens.",
    deliverables: [
      "Application mobile citoyenne",
      "Dashboard institutionnel complet",
      "Système de géolocalisation précis",
      "Workflow de traitement des incidents",
      "Notifications en temps réel",
      "Statistiques et rapports automatisés",
      "API d'intégration municipale"
    ],
    impact: [
      "Réduction de 45% des délais d'intervention",
      "Transparence publique renforcée",
      "Optimisation des ressources municipales",
      "+10 000 signalements traités",
      "Satisfaction citoyenne en hausse de 60%"
    ],
    status: "Terminé",
    category: "produits",
    year: "2022",
    client: "Municipalités partenaires",
    location: "Togo, Côte d'Ivoire",
    duration: "10 mois",
    technologies: ["Flutter", "Firebase", "Google Maps API", "Node.js"],
    mainImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2033&auto=format&fit=crop"
    ],
    nextProject: "clinique-biasa",
    prevProject: "yual"
  },
  {
    id: "biasa",
    slug: "clinique-biasa",
    title: "Clinique Biasa",
    subtitle: "Santé & Services",
    description: "Digitalisation complète des processus médicaux et administratifs.",
    fullDescription: "La Clinique Biasa a fait appel à Maono pour une transformation digitale complète de ses processus. Du dossier patient électronique à la prise de rendez-vous en ligne, en passant par l'automatisation des flux administratifs, cette solution ERP santé optimise chaque aspect de la gestion clinique. L'objectif : améliorer l'expérience patient tout en augmentant l'efficacité opérationnelle.",
    deliverables: [
      "Dossiers patients électroniques sécurisés",
      "Système de prise de rendez-vous en ligne",
      "Automatisation des flux administratifs",
      "ERP santé personnalisé",
      "Gestion de la pharmacie interne",
      "Facturation et comptabilité intégrées",
      "Reporting médical automatisé"
    ],
    impact: [
      "Amélioration de 50% de l'expérience patient",
      "Réduction de 60% des délais d'attente",
      "Zéro perte de dossiers médicaux",
      "Optimisation de la gestion interne",
      "Conformité aux standards de santé"
    ],
    status: "Terminé",
    category: "entreprises",
    year: "2023",
    client: "Clinique Biasa",
    location: "Lomé, Togo",
    duration: "6 mois",
    technologies: ["Odoo Health", "PostgreSQL", "Python", "Docker"],
    mainImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1538108149393-fdfd816958d5?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
    ],
    nextProject: "calebasse-magazine",
    prevProject: "mji"
  },
  {
    id: "calebasse",
    slug: "calebasse-magazine",
    title: "Calebasse Magazine",
    subtitle: "Édition & Storytelling",
    description: "Identité visuelle et système éditorial pour le magazine culturel africain.",
    fullDescription: "Calebasse Magazine est une publication dédiée à la culture africaine contemporaine. Maono a créé une identité visuelle forte et un système éditorial cohérent qui reflètent la richesse et la diversité du continent. Du logo aux maquettes print et digitales, chaque élément a été pensé pour positionner Calebasse comme une référence éditoriale premium à l'échelle internationale.",
    deliverables: [
      "Identité visuelle complète",
      "Logo et déclinaisons",
      "Système graphique éditorial",
      "Maquettes print et digitales",
      "Guidelines de marque",
      "Templates éditoriaux",
      "Direction artistique continue"
    ],
    impact: [
      "Reconnaissance internationale de la marque",
      "Cohérence éditoriale sur tous supports",
      "Positionnement premium affirmé",
      "Augmentation de 200% du lectorat",
      "Partenariats prestigieux obtenus"
    ],
    status: "Terminé",
    category: "branding",
    year: "2022",
    client: "Calebasse Media",
    location: "Paris, France",
    duration: "4 mois",
    technologies: ["Adobe Creative Suite", "Figma", "InDesign"],
    mainImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2074&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1586339949916-3e9457bed613?q=80&w=2070&auto=format&fit=crop"
    ],
    nextProject: "cyber-defense-africa",
    prevProject: "clinique-biasa"
  },
  {
    id: "cyberdefense",
    slug: "cyber-defense-africa",
    title: "Cyber Defense Africa",
    subtitle: "Campagnes & Identité",
    description: "Stratégie de communication et identité visuelle pour la cybersécurité africaine.",
    fullDescription: "Cyber Defense Africa est un acteur majeur de la cybersécurité sur le continent. Maono a développé une stratégie de communication complète et une identité visuelle qui positionnent l'entreprise comme leader de confiance dans un secteur hautement technique. Des campagnes digitales aux supports corporate, chaque touchpoint renforce la crédibilité et l'expertise de CDA.",
    deliverables: [
      "Identité visuelle premium",
      "Stratégie de communication globale",
      "Campagnes digitales multi-canal",
      "Supports corporate complets",
      "Guidelines de marque détaillées",
      "Site web institutionnel",
      "Contenus thought leadership"
    ],
    impact: [
      "Positionnement leader établi",
      "Reconnaissance sectorielle accrue",
      "Cohérence multi-canal parfaite",
      "Acquisition de clients enterprise",
      "Visibilité internationale"
    ],
    status: "Terminé",
    category: "branding",
    year: "2023",
    client: "Cyber Defense Africa",
    location: "Lomé, Togo",
    duration: "5 mois",
    technologies: ["Figma", "Adobe Creative Suite", "Webflow"],
    mainImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1510511459019-5dee995ad3ff?q=80&w=2070&auto=format&fit=crop"
    ],
    nextProject: "asky-airlines",
    prevProject: "calebasse-magazine"
  },
  {
    id: "asky",
    slug: "asky-airlines",
    title: "ASKY Airlines",
    subtitle: "Branding & Communication",
    description: "Accompagnement créatif et campagnes pour la compagnie aérienne panafricaine.",
    fullDescription: "ASKY Airlines, compagnie aérienne panafricaine de référence, a confié à Maono l'accompagnement créatif de ses campagnes de communication. Des publicités institutionnelles aux campagnes promotionnelles, Maono assure une présence de marque cohérente et premium qui renforce le positionnement d'ASKY comme acteur incontournable du transport aérien africain.",
    deliverables: [
      "Campagnes publicitaires 360°",
      "Supports de communication variés",
      "Identité digitale renforcée",
      "Content strategy long-terme",
      "Vidéos promotionnelles",
      "Social media management",
      "Events branding"
    ],
    impact: [
      "Visibilité de marque accrue de 150%",
      "Engagement digital multiplié par 3",
      "Image premium consolidée",
      "Top of mind renforcé",
      "ROI campagnes optimisé"
    ],
    status: "Terminé",
    category: "branding",
    year: "2021-2024",
    client: "ASKY Airlines",
    location: "Lomé, Togo",
    duration: "Partenariat continu",
    technologies: ["Adobe Creative Suite", "After Effects", "Premiere Pro"],
    mainImage: "https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520437358207-323b43b50729?q=80&w=2070&auto=format&fit=crop"
    ],
    nextProject: "digital-government-transformation",
    prevProject: "cyber-defense-africa"
  }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return projects;
  return projects.filter(p => p.category === category);
}

export function getAllProjectSlugs(): string[] {
  return projects.map(p => p.slug);
}
