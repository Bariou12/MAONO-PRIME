"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

interface ActualitesHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function ActualitesHero({ searchQuery, onSearchChange }: ActualitesHeroProps) {
  return (
    <section className="relative min-h-[60vh] w-full flex flex-col items-center justify-center overflow-hidden bg-background pt-32 pb-16">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white/5" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-accent/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 px-6 max-w-5xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl md:text-7xl font-bold tracking-tighter leading-[1.1] mb-6"
        >
          Combien en savez-vous
          <br />
          sur le marketing
          <span className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 mx-2 rounded-xl bg-accent/20 align-middle">
            <span className="text-2xl md:text-4xl">📱</span>
          </span>
          ?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12"
        >
          À l&apos;ère de l&apos;intelligence artificielle, découvrez ce qui marche le plus pour votre business en terme de marketing en Afrique et dans le monde.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un article, podcast ou vidéo..."
              className="w-full pl-14 pr-6 py-4 bg-zinc-900/80 border border-white/10 rounded-full text-white placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
