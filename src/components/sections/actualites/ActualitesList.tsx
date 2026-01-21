"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Play, Clock, ArrowRight } from "lucide-react";
import { Actualite } from "@/lib/data/actualites";

interface ActualitesListProps {
  actualites: Actualite[];
}

export function ActualitesList({ actualites }: ActualitesListProps) {
  return (
    <section className="py-16 bg-background">
      <div className="container px-6">
        <div className="space-y-8">
          {actualites.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/actualites/${item.slug}`}>
                <div className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 p-6 md:p-8 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-accent/30 transition-all duration-500">
                  <div className="md:col-span-4 relative aspect-video md:aspect-square rounded-xl overflow-hidden">
                    <Image
                      src={item.thumbnailUrl}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {(item.category === "podcast" || item.category === "video") && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-500">
                          <Play className="text-white ml-1" size={24} fill="white" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs uppercase tracking-widest text-accent font-bold">
                          {item.category === "podcast" ? "Podcast" : item.category === "video" ? "Vidéo" : "Article"}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span className="text-sm text-muted-foreground">{item.date}</span>
                        {item.duration && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-white/30" />
                            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Clock size={14} />
                              {item.duration}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold leading-tight mb-4 group-hover:text-accent transition-colors line-clamp-2">
                        {item.title}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed line-clamp-3 mb-6">
                        {item.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      {item.tags && (
                        <div className="flex flex-wrap gap-2">
                          {item.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs rounded-full bg-white/5 text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-sm font-medium">Découvrir</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {actualites.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">Aucun résultat trouvé pour votre recherche.</p>
          </div>
        )}
      </div>
    </section>
  );
}
