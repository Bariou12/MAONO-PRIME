import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ExpertiseHero } from "@/components/sections/expertise/ExpertiseHero";
import { ExpertiseApproach } from "@/components/sections/expertise/ExpertiseApproach";
import { ExpertisePillars } from "@/components/sections/expertise/ExpertisePillars";
import { ExpertiseCombination } from "@/components/sections/expertise/ExpertiseCombination";
import { ExpertiseTarget } from "@/components/sections/expertise/ExpertiseTarget";
import { ExpertiseCTA } from "@/components/sections/expertise/ExpertiseCTA";

export default function ExpertisePage() {
  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <ExpertiseHero />
      <ExpertiseApproach />
      <ExpertisePillars />
      <ExpertiseCombination />
      <ExpertiseTarget />
      <ExpertiseCTA />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
