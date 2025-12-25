"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const reasons = [
  { title: "Expertise africaine", description: "Une compréhension profonde des enjeux locaux couplée à des standards internationaux." },
  { title: "Approche end-to-end", description: "De la stratégie à la maintenance, nous couvrons tout le cycle de vie digital." },
  { title: "Impact mesurable", description: "Nous créons des systèmes qui génèrent des résultats concrets pour votre organisation." }
];

export function AgencyFinalCTA() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 border border-white/5 bg-white/[0.01] rounded-2xl hover:bg-white/[0.03] transition-colors group"
            >
              <h4 className="text-xl font-display font-bold mb-4 text-accent group-hover:text-white transition-colors">
                {reason.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center max-w-4xl mx-auto border-t border-white/5 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-8">
              Construisons ensemble des <span className="italic text-accent">systèmes qui comptent.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Vous avez un projet, une problématique ou une ambition digitale ? Maono est prête à relever le défi.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="rounded-full px-10 py-7 text-lg bg-accent text-white hover:bg-accent/90 transition-all group">
                Démarrer un projet
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost" className="rounded-full px-10 py-7 text-lg border border-white/10 hover:border-white/20">
                Nous contacter
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Background visual - subtle pulse */}
      <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-full h-full bg-accent/10 rounded-full blur-[120px] opacity-20 pointer-events-none" />
    </section>
  );
}
