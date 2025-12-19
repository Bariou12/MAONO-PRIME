"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const phrases = [
  "Maono n’imite pas.",
  "Maono incarne.",
  "Nous plaçons le design au cœur de la technologie, de la culture et de la performance.",
  "Nous transformons la créativité en systèmes.",
  "L’identité en influence.",
  "L’innovation en impact mesurable."
];

function Phrase({ children, index }: { children: string; index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
  const y = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [20, 0, -20]);

  return (
    <motion.p
      ref={ref}
      style={{ opacity, y }}
      className={`text-3xl md:text-6xl font-display font-bold leading-tight mb-12 last:mb-0 ${
        index % 2 === 0 ? "text-left" : "text-right"
      }`}
    >
      {children}
    </motion.p>
  );
}

export function Manifesto() {
  return (
    <section className="relative min-h-screen bg-background py-32 px-6 md:px-24 flex flex-col justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        {phrases.map((phrase, i) => (
          <Phrase key={i} index={i}>
            {phrase}
          </Phrase>
        ))}
      </div>

      {/* Decorative organic shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border border-accent/10 rounded-full opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-accent/5 rounded-full opacity-20 pointer-events-none" />
    </section>
  );
}
