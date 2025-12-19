"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const cases = [
  {
    title: "Digital Gov Transformation",
    category: "Institutionnel",
    impact: "+45% d'efficacité administrative",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "AI Ecosystem for Retail",
    category: "Entreprise",
    impact: "Optimisation de supply chain en temps réel",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000",
  },
];

function CaseCard({ project, index }: { project: typeof cases[0]; index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={ref} className="relative group overflow-hidden rounded-3xl bg-charcoal aspect-[16/10] md:aspect-[16/7]">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-out"
        />
      </motion.div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 flex flex-col md:flex-row justify-between items-end gap-8">
        <div>
          <span className="text-xs font-bold tracking-[0.3em] text-accent uppercase mb-4 block">
            {project.category}
          </span>
          <h3 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            {project.title}
          </h3>
          <p className="text-lg text-muted-foreground font-medium">
            {project.impact}
          </p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md hover:bg-white hover:text-black transition-all"
        >
          Voir
        </motion.button>
      </div>
    </div>
  );
}

export function CaseStudies() {
  return (
    <section id="impact" className="bg-background py-32 px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-24">
          <h2 className="font-display text-4xl md:text-7xl font-bold tracking-tighter uppercase">
            L'Impact <span className="text-accent italic">réel</span>
          </h2>
          <div className="hidden md:block w-32 h-[1px] bg-white/10" />
        </div>

        <div className="flex flex-col gap-24">
          {cases.map((project, i) => (
            <CaseCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
