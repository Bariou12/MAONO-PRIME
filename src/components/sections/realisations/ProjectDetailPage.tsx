"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, MapPin, Clock, Users, CheckCircle2, TrendingUp, Quote } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Project, getProjectBySlug } from "@/lib/data/projects";

interface ProjectDetailPageProps {
  project: Project;
}

const categoryLabels: Record<string, string> = {
  institutions: "Institutions & Gouvernements",
  entreprises: "Entreprises & Écosystèmes",
  produits: "Produits & Plateformes",
  branding: "Branding & Médias"
};

export function ProjectDetailPage({ project }: ProjectDetailPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const nextProject = project.nextProject ? getProjectBySlug(project.nextProject) : null;
  const prevProject = project.prevProject ? getProjectBySlug(project.prevProject) : null;

  return (
    <main className="relative min-h-screen bg-background">
      <CustomCursor />
      <Navbar />

      <section ref={heroRef} className="relative h-[90vh] overflow-hidden">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={project.mainImage} 
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-20" />
        </motion.div>

        <div className="relative z-30 h-full flex flex-col justify-end pb-20 px-6 md:px-12 lg:px-24">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <Link 
                href="/realisations"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Retour aux réalisations
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center gap-4">
                <span className="px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] bg-accent/10 text-accent border border-accent/20 rounded-full font-medium">
                  {categoryLabels[project.category]}
                </span>
                <span className={`px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] rounded-full font-medium ${
                  project.status === "Terminé" 
                    ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}>
                  {project.status}
                </span>
              </div>

              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
                {project.title}
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl font-light leading-relaxed">
                {project.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-8 mt-12 text-sm"
            >
              {project.client && (
                <div className="flex items-center gap-3">
                  <Users size={18} className="text-accent" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">Client</span>
                    <span className="text-foreground">{project.client}</span>
                  </div>
                </div>
              )}
              {project.location && (
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-accent" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">Localisation</span>
                    <span className="text-foreground">{project.location}</span>
                  </div>
                </div>
              )}
              {project.year && (
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-accent" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">Année</span>
                    <span className="text-foreground">{project.year}</span>
                  </div>
                </div>
              )}
              {project.duration && (
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-accent" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-muted-foreground mb-0.5">Durée</span>
                    <span className="text-foreground">{project.duration}</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <h2 className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-6">
                Le Projet
              </h2>
              <p className="text-xl md:text-2xl text-foreground leading-relaxed font-light">
                {project.fullDescription}
              </p>
            </motion.div>

            {project.technologies && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="lg:col-span-5"
              >
                <h2 className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-6">
                  Technologies
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="px-4 py-2 bg-secondary/50 border border-white/5 rounded-lg text-sm text-foreground hover:border-accent/30 transition-colors"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 lg:px-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="text-accent" size={24} />
                </div>
                <h2 className="font-display text-3xl font-bold">Ce que Maono a livré</h2>
              </div>
              <ul className="space-y-4">
                {project.deliverables.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <span className="w-2 h-2 bg-accent rounded-full mt-2.5 group-hover:scale-150 transition-transform" />
                    <span className="text-lg text-foreground/80 group-hover:text-foreground transition-colors">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-green-400" size={24} />
                </div>
                <h2 className="font-display text-3xl font-bold">Impact mesuré</h2>
              </div>
              <ul className="space-y-4">
                {project.impact.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <span className="w-2 h-2 bg-green-400 rounded-full mt-2.5 group-hover:scale-150 transition-transform" />
                    <span className="text-lg text-foreground/80 group-hover:text-foreground transition-colors">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
        </section>

        {project.gallery && project.gallery.length > 0 && (
          <section className="py-24 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-12"
              >
                Aperçu du projet
              </motion.h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {project.gallery.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className={`relative overflow-hidden rounded-2xl group ${
                      index === 0 ? "md:col-span-2 md:row-span-2" : ""
                    }`}
                  >
                    <div className="aspect-[4/3] w-full">
                      <img
                        src={image}
                        alt={`${project.title} - Gallerie ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {project.testimonial && (

        <section className="py-32 px-6 md:px-12 lg:px-24">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <Quote className="absolute -top-8 -left-4 text-accent/20" size={80} />
              <blockquote className="relative z-10">
                <p className="font-display text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-foreground mb-10">
                  "{project.testimonial.quote}"
                </p>
                <footer className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold text-xl">
                    {project.testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <cite className="not-italic font-semibold text-foreground block">
                      {project.testimonial.author}
                    </cite>
                    <span className="text-sm text-muted-foreground">
                      {project.testimonial.role}
                    </span>
                  </div>
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </section>
      )}

      <section className="py-24 px-6 md:px-12 lg:px-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold mb-12 text-center"
          >
            Explorer d'autres projets
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {prevProject && (
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Link 
                  href={`/realisations/${prevProject.slug}`}
                  className="group block p-8 bg-secondary/30 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500"
                >
                  <div className="flex items-center gap-3 text-muted-foreground mb-4">
                    <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                    <span className="text-[10px] uppercase tracking-widest">Projet précédent</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold group-hover:text-accent transition-colors">
                    {prevProject.title}
                  </h3>
                  <p className="text-muted-foreground mt-2">{prevProject.subtitle}</p>
                </Link>
              </motion.div>
            )}

            {nextProject && (
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={!prevProject ? "md:col-start-2" : ""}
              >
                <Link 
                  href={`/realisations/${nextProject.slug}`}
                  className="group block p-8 bg-secondary/30 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500 text-right"
                >
                  <div className="flex items-center justify-end gap-3 text-muted-foreground mb-4">
                    <span className="text-[10px] uppercase tracking-widest">Projet suivant</span>
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                  <h3 className="font-display text-2xl font-bold group-hover:text-accent transition-colors">
                    {nextProject.title}
                  </h3>
                  <p className="text-muted-foreground mt-2">{nextProject.subtitle}</p>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Vous avez un projet similaire ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discutons de vos objectifs et voyons comment Maono peut vous accompagner.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="group px-8 py-4 bg-accent text-black font-semibold rounded-full hover:bg-accent/90 transition-all duration-300 flex items-center gap-2"
              >
                Démarrer un projet
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/realisations"
                className="px-8 py-4 border border-white/20 text-foreground font-semibold rounded-full hover:bg-white/5 transition-all duration-300"
              >
                Voir toutes les réalisations
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
