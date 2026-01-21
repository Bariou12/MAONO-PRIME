export interface Actualite {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "podcast" | "video" | "article";
  mediaType?: "youtube" | "spotify" | "none";
  mediaUrl?: string;
  thumbnailUrl: string;
  date: string;
  duration?: string;
  author?: string;
  tags?: string[];
}

export const actualites: Actualite[] = [
  {
    id: "1",
    slug: "marketing-ia-afrique",
    title: "L'IA et l'Intelligence Artificielle : Un Nouveau Chapitre pour les Organisations Africaines et la Digitalisation du Continent",
    excerpt: "À l'ère de l'intelligence artificielle, découvrez ce qui marche le plus pour votre business en terme de marketing en Afrique et dans le monde.",
    content: `L'intelligence artificielle transforme profondément le paysage économique africain. Dans ce podcast, nous explorons comment les entreprises peuvent tirer parti des technologies émergentes pour accélérer leur croissance.

Les organisations africaines font face à des défis uniques, mais aussi à des opportunités sans précédent. L'IA permet de contourner certaines barrières traditionnelles et d'offrir des services innovants à des millions de personnes.

Nous abordons les stratégies marketing les plus efficaces, les outils d'automatisation essentiels, et les meilleures pratiques pour intégrer l'IA dans votre stratégie digitale.`,
    category: "podcast",
    mediaType: "spotify",
    mediaUrl: "https://open.spotify.com/episode/example1",
    thumbnailUrl: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?q=80&w=2070&auto=format&fit=crop",
    date: "21 Déc. 2024",
    duration: "34 min",
    author: "Maono Team",
    tags: ["IA", "Marketing", "Afrique", "Digital"]
  },
  {
    id: "2",
    slug: "identite-culturelle-business",
    title: "Construire une Identité Forte sans Diluer sa Modernité ou ses Valeurs Culturelles",
    excerpt: "À l'heure où les entreprises cherchent à se démarquer, comment construire une identité culturelle et authentique tout en restant moderne ?",
    content: `L'identité de marque en Afrique pose des questions fondamentales : comment être moderne sans renier ses racines ? Comment être authentique dans un monde globalisé ?

Ce podcast explore les stratégies de marques africaines qui ont réussi à créer une identité forte, distinctive et résolument tournée vers l'avenir, sans perdre leur ancrage culturel.

Nous analysons des cas concrets d'entreprises qui ont su naviguer entre tradition et innovation, créant ainsi une proposition de valeur unique sur le marché mondial.`,
    category: "podcast",
    mediaType: "spotify",
    mediaUrl: "https://open.spotify.com/episode/example2",
    thumbnailUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop",
    date: "18 Déc. 2024",
    duration: "28 min",
    author: "Maono Team",
    tags: ["Branding", "Culture", "Identité", "Stratégie"]
  },
  {
    id: "3",
    slug: "collaboration-africaine-digitale",
    title: "Collaboration Africaine dans le Digital : Les Clés d'un Partenariat Réussi entre Entreprises du Continent",
    excerpt: "La collaboration est souvent perçue comme un défi, mais elle peut aussi devenir une source de croissance. Découvrez les secrets d'un partenariat réussi.",
    content: `Les partenariats entre entreprises africaines représentent un levier de croissance considérable, pourtant souvent sous-exploité.

Dans cette discussion, nous abordons les meilleures pratiques pour créer des collaborations durables et fructueuses : de la négociation initiale à l'exécution conjointe de projets ambitieux.

Exemples concrets, retours d'expérience et conseils pratiques pour transformer vos partenariats en véritables accélérateurs de croissance.`,
    category: "podcast",
    mediaType: "spotify",
    mediaUrl: "https://open.spotify.com/episode/example3",
    thumbnailUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    date: "15 Déc. 2024",
    duration: "42 min",
    author: "Maono Team",
    tags: ["Collaboration", "Partenariat", "Business", "Afrique"]
  },
  {
    id: "4",
    slug: "digitalisation-secteur-public",
    title: "Digitalisation Sectorielle : Automatisation des Systèmes d'Information et Perspective de l'Expérience Utilisateur pour le Secteur Public",
    excerpt: "La digitalisation n'est pas une question souvent réservée au secteur privé. Les acteurs publics peuvent également tirer parti de ces innovations.",
    content: `La transformation digitale du secteur public africain est en marche. Mais comment concilier les exigences de service public avec les impératifs d'efficacité du numérique ?

Ce podcast explore les défis et opportunités de la digitalisation des administrations, avec un focus particulier sur l'expérience utilisateur et l'automatisation des processus.

Retours d'expérience de projets gouvernementaux, analyse des erreurs à éviter et recommandations pour une transformation réussie.`,
    category: "podcast",
    mediaType: "youtube",
    mediaUrl: "https://www.youtube.com/watch?v=example4",
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    date: "10 Déc. 2024",
    duration: "38 min",
    author: "Maono Team",
    tags: ["Secteur Public", "Digital", "UX", "Automatisation"]
  },
  {
    id: "5",
    slug: "identite-numerique-entreprises",
    title: "Identité Numérique, Maintenance, Conformité et Transformation : L'Impératif pour les Entreprises Africaines",
    excerpt: "Comment bâtir une marque durable sur le continent ? L'impact du digital sur l'identité des entreprises africaines est plus fort que jamais.",
    content: `L'identité numérique est devenue un enjeu stratégique majeur pour les entreprises africaines. Au-delà du simple logo, c'est toute la présence en ligne qui doit être pensée de manière cohérente.

Ce podcast aborde les questions de conformité, de maintenance et de transformation continue de l'identité numérique. Comment s'adapter aux évolutions technologiques tout en maintenant une image de marque forte ?

Conseils pratiques pour construire et maintenir une présence digitale professionnelle et impactante.`,
    category: "video",
    mediaType: "youtube",
    mediaUrl: "https://www.youtube.com/watch?v=example5",
    thumbnailUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    date: "05 Déc. 2024",
    duration: "45 min",
    author: "Maono Team",
    tags: ["Identité", "Digital", "Conformité", "Transformation"]
  },
  {
    id: "6",
    slug: "economie-inclusive-tech",
    title: "Économie Inclusive entre les Collaborations, les Startups et le Secteur Privé comme Partie Prenante d'une Économie Plus Inclusive",
    excerpt: "Les startups africaines se trouvent à un carrefour passionnant. À travers un voyage dans les méandres de l'écosystème tech africain.",
    content: `L'économie inclusive en Afrique passe par une collaboration étroite entre startups innovantes et grands groupes établis. Ce podcast explore les modèles de partenariat qui fonctionnent.

Nous analysons comment les entreprises peuvent contribuer à une économie plus inclusive tout en créant de la valeur pour leurs actionnaires. Les exemples de réussite sont nombreux et inspirants.

Discussion sur les défis, les opportunités et les meilleures pratiques pour construire un écosystème entrepreneurial florissant et inclusif.`,
    category: "podcast",
    mediaType: "spotify",
    mediaUrl: "https://open.spotify.com/episode/example6",
    thumbnailUrl: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop",
    date: "01 Déc. 2024",
    duration: "36 min",
    author: "Maono Team",
    tags: ["Économie", "Startups", "Inclusion", "Tech"]
  },
  {
    id: "7",
    slug: "avenir-formation-professionnelle",
    title: "L'Avenir de la Formation Professionnelle : Compétences Numériques, Certifications et Formations Professionnalisantes en Afrique",
    excerpt: "À quoi ressemblera la formation professionnelle de demain ? Une mise en perspective des défis et des méthodes modernes et les enseignements.",
    content: `La formation professionnelle en Afrique est en pleine mutation. Les compétences numériques deviennent incontournables, mais comment les acquérir efficacement ?

Ce podcast explore les nouvelles approches de formation : certifications en ligne, bootcamps intensifs, apprentissage par projet. Quelles sont les méthodes les plus efficaces pour le contexte africain ?

Interviews d'experts en éducation et témoignages de professionnels ayant réussi leur reconversion grâce aux formations digitales.`,
    category: "video",
    mediaType: "youtube",
    mediaUrl: "https://www.youtube.com/watch?v=example7",
    thumbnailUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop",
    date: "25 Nov. 2024",
    duration: "52 min",
    author: "Maono Team",
    tags: ["Formation", "Compétences", "Éducation", "Digital"]
  },
  {
    id: "8",
    slug: "numerique-gouvernance-donnees",
    title: "Chapitre de la Réflexion Stratégique et Discussion sur le Numérique de la Gouvernance des Données en Afrique",
    excerpt: "Trop souvent, les décideurs politiques s'appuient sur des données de l'économie numérique dans les processus de conception, en négligeant parfois.",
    content: `La gouvernance des données est un enjeu crucial pour le développement numérique de l'Afrique. Comment les décideurs peuvent-ils mieux intégrer les données dans leurs processus de décision ?

Ce podcast propose une réflexion stratégique sur les enjeux de souveraineté numérique, de protection des données personnelles et de valorisation des données pour le développement économique.

Analyse des meilleures pratiques internationales et recommandations pour un cadre réglementaire adapté au contexte africain.`,
    category: "article",
    mediaType: "none",
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    date: "20 Nov. 2024",
    duration: "8 min lecture",
    author: "Maono Team",
    tags: ["Gouvernance", "Données", "Stratégie", "Politique"]
  }
];

export function getActualiteBySlug(slug: string): Actualite | undefined {
  return actualites.find(a => a.slug === slug);
}

export function getAllActualiteSlugs(): string[] {
  return actualites.map(a => a.slug);
}

export function getActualitesByCategory(category: string): Actualite[] {
  if (category === "all") return actualites;
  return actualites.filter(a => a.category === category);
}
