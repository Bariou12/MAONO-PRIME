"use client";

import { motion } from "framer-motion";
import { ExternalLink, Headphones, Video } from "lucide-react";
import { Actualite } from "@/lib/data/actualites";

interface ActualiteDetailContentProps {
  actualite: Actualite;
}

export function ActualiteDetailContent({ actualite }: ActualiteDetailContentProps) {
  const handleOpenMedia = () => {
    if (actualite.mediaUrl) {
      window.parent.postMessage({ type: "OPEN_EXTERNAL_URL", data: { url: actualite.mediaUrl } }, "*");
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="container px-6">
        <div className="max-w-4xl mx-auto">
          {actualite.mediaUrl && actualite.mediaType !== "none" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="p-8 rounded-2xl bg-zinc-900/50 border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  {actualite.mediaType === "spotify" ? (
                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                      <Headphones className="text-green-400" size={24} />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                      <Video className="text-red-400" size={24} />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-lg">
                      {actualite.mediaType === "spotify" ? "Écouter sur Spotify" : "Regarder sur YouTube"}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {actualite.mediaType === "spotify" 
                        ? "Accédez au podcast complet sur Spotify" 
                        : "Regardez la vidéo complète sur YouTube"}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleOpenMedia}
                  className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${
                    actualite.mediaType === "spotify"
                      ? "bg-green-500 hover:bg-green-600 text-black"
                      : "bg-red-500 hover:bg-red-600 text-white"
                  }`}
                >
                  {actualite.mediaType === "spotify" ? (
                    <>
                      <Headphones size={20} />
                      <span>Écouter le podcast</span>
                    </>
                  ) : (
                    <>
                      <Video size={20} />
                      <span>Regarder la vidéo</span>
                    </>
                  )}
                  <ExternalLink size={16} />
                </button>
              </div>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-invert prose-lg max-w-none"
          >
            <div className="space-y-6">
              {actualite.content.split("\n\n").map((paragraph, index) => (
                <p key={index} className="text-lg text-muted-foreground leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {actualite.tags && actualite.tags.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 pt-8 border-t border-white/10"
            >
              <h4 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Tags</h4>
              <div className="flex flex-wrap gap-3">
                {actualite.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full bg-white/5 text-sm text-muted-foreground hover:bg-accent/20 hover:text-accent transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
