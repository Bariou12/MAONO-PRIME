"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { RealisationsHero } from "@/components/sections/realisations/RealisationsHero";
import { RealisationsFilter } from "@/components/sections/realisations/RealisationsFilter";
import { ProjectsGrid } from "@/components/sections/realisations/ProjectsGrid";
import { RealisationsStats } from "@/components/sections/realisations/RealisationsStats";
import { RealisationsCTA } from "@/components/sections/realisations/RealisationsCTA";

export default function RealisationsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <RealisationsHero />
      <RealisationsFilter 
        activeFilter={activeFilter} 
        onFilterChange={setActiveFilter} 
      />
      <ProjectsGrid activeFilter={activeFilter} />
      <RealisationsStats />
      <RealisationsCTA />
      
      <Footer />
      
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
