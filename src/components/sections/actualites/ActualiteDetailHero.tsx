"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, User, Play, ExternalLink } from "lucide-react";
import { Actualite } from "@/lib/data/actualites";

interface ActualiteDetailHeroProps {
  actualite: Actualite;
}

export function ActualiteDetailHero({ actualite }: ActualiteDetailHeroProps) {
  return (
    <section className="relative pt-32 pb-16 bg-background overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/10 rounded-full blur-[150px]" />
      </div>

      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            <span>Retour aux actualités</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="px-4 py-1.5 text-xs uppercase tracking-widest font-bold rounded-full bg-accent/20 text-accent">
                {actualite.category === "podcast" ? "Podcast" : actualite.category === "video" ? "Vidéo" : "Article"}
              </span>
              {actualite.mediaType === "youtube" && (
                <span className="px-3 py-1 text-xs rounded-full bg-red-500/20 text-red-400">YouTube</span>
              )}
              {actualite.mediaType === "spotify" && (
                <span className="px-3 py-1 text-xs rounded-full bg-green-500/20 text-green-400">Spotify</span>
              )}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl md:text-5xl font-display font-bold tracking-tight leading-[1.1] mb-8"
            >
              {actualite.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8"
            >
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{actualite.date}</span>
              </div>
              {actualite.duration && (
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{actualite.duration}</span>
                </div>
              )}
              {actualite.author && (
                <div className="flex items-center gap-2">
                  <User size={16} />
                  <span>{actualite.author}</span>
                </div>
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              {actualite.excerpt}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative aspect-video rounded-2xl overflow-hidden group"
          >
            <Image
              src={actualite.thumbnailUrl}
              alt={actualite.title}
              fill
              className="object-cover"
            />
            {(actualite.category === "podcast" || actualite.category === "video") && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                  <Play className="text-white ml-1" size={32} fill="white" />
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
