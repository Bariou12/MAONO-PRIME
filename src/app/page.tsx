import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Services } from "@/components/sections/Services";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { AfricanContext } from "@/components/sections/AfricanContext";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <Navbar />
      
      <Hero />
      <Manifesto />
      <Services />
      <Ecosystem />
      <CaseStudies />
      <AfricanContext />
      <CTA />
      
      <Footer />
      
      {/* Global Grain/Noise Overlay */}
      <div className="fixed inset-0 bg-noise opacity-[0.03] pointer-events-none z-[100]" />
    </main>
  );
}
