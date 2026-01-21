"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ActualitesHero } from "@/components/sections/actualites/ActualitesHero";
import { ActualitesList } from "@/components/sections/actualites/ActualitesList";
import { actualites } from "@/lib/data/actualites";

type CategoryFilter = "all" | "podcast" | "video" | "article";

export default function ActualitesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");

  const filteredActualites = useMemo(() => {
    let result = actualites;
    
    if (activeFilter !== "all") {
      result = result.filter((item) => item.category === activeFilter);
    }
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.excerpt.toLowerCase().includes(query) ||
          item.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    }
    
    return result;
  }, [searchQuery, activeFilter]);

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ActualitesHero 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      
      <ActualitesList actualites={filteredActualites} />
      
      <Footer />
      
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
