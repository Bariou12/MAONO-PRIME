"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ActualitesHero } from "@/components/sections/actualites/ActualitesHero";
import { ActualitesList } from "@/components/sections/actualites/ActualitesList";
import { actualites } from "@/lib/data/actualites";

export default function ActualitesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredActualites = useMemo(() => {
    if (!searchQuery.trim()) return actualites;
    
    const query = searchQuery.toLowerCase();
    return actualites.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query) ||
        item.tags?.some((tag) => tag.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ActualitesHero 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <ActualitesList actualites={filteredActualites} />
      
      <Footer />
      
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
