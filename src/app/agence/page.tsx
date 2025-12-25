import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { AgencyHero } from "@/components/sections/agency/AgencyHero";
import { AgencyContext } from "@/components/sections/agency/AgencyContext";
import { AgencyManifesto } from "@/components/sections/agency/AgencyManifesto";
import { AgencyVision } from "@/components/sections/agency/AgencyVision";
import { AgencyMethod } from "@/components/sections/agency/AgencyMethod";
import { AgencyEcosystemDetailed } from "@/components/sections/agency/AgencyEcosystemDetailed";
import { AgencyTeam } from "@/components/sections/agency/AgencyTeam";
import { AgencyFinalCTA } from "@/components/sections/agency/AgencyFinalCTA";

export default function AgencyPage() {
  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <AgencyHero />
      <AgencyContext />
      <AgencyManifesto />
      <AgencyVision />
      <AgencyMethod />
      <AgencyEcosystemDetailed />
      <AgencyTeam />
      <AgencyFinalCTA />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
