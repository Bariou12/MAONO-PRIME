"use client";

import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ActualiteDetailHero } from "@/components/sections/actualites/ActualiteDetailHero";
import { ActualiteDetailContent } from "@/components/sections/actualites/ActualiteDetailContent";
import { ActualiteRelated } from "@/components/sections/actualites/ActualiteRelated";
import { getActualiteBySlug } from "@/lib/data/actualites";
import { use } from "react";

interface ActualiteDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default function ActualiteDetailPage({ params }: ActualiteDetailPageProps) {
  const { slug } = use(params);
  const actualite = getActualiteBySlug(slug);

  if (!actualite) {
    notFound();
  }

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ActualiteDetailHero actualite={actualite} />
      <ActualiteDetailContent actualite={actualite} />
      <ActualiteRelated currentSlug={slug} />
      
      <Footer />
      
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
