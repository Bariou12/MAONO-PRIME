"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import { Actualite, actualites } from "@/lib/data/actualites";

interface ActualiteRelatedProps {
  currentSlug: string;
}

export function ActualiteRelated({ currentSlug }: ActualiteRelatedProps) {
  const relatedItems = actualites
    .filter((item) => item.slug !== currentSlug)
    .slice(0, 3);

  if (relatedItems.length === 0) return null;

  return (
    <section className="py-20 bg-zinc-950/50">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4">
            À découvrir aussi
          </h2>
          <p className="text-2xl md:text-3xl font-display font-bold">
            Autres contenus qui pourraient vous intéresser
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/actualites/${item.slug}`}>
                <div className="group rounded-2xl bg-zinc-900/30 border border-white/5 overflow-hidden hover:border-accent/30 transition-all">
                  <div className="relative aspect-video">
                    <Image
                      src={item.thumbnailUrl}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {(item.category === "podcast" || item.category === "video") && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-accent transition-colors">
                          <Play className="text-white ml-0.5" size={20} fill="white" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs uppercase tracking-widest text-accent font-bold">
                        {item.category === "podcast" ? "Podcast" : item.category === "video" ? "Vidéo" : "Article"}
                      </span>
                      <span className="text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    <h3 className="font-bold leading-tight line-clamp-2 group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-accent hover:underline"
          >
            <span>Voir toutes les actualités</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
