"use client";

import { motion } from "framer-motion";
import { MaonoLogo } from "./MaonoLogo";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Link from "next/link";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-6 py-8 md:px-12 flex justify-between items-center mix-blend-difference text-white"
    >
      <MaonoLogo />
      
          <nav className="hidden md:flex items-center gap-12">
{[
                { name: "A propos", href: "/agence" },
                  { name: "Expertises", href: "/expertises" },
                  { name: "Intégration Odoo", href: "/expertises/odoo" },
                  { name: "Réalisations", href: "/realisations" },
                  { name: "Actualités", href: "/actualites" },
                { name: "Contact", href: "/#contact" }
              ].map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium hover:text-accent transition-colors duration-300"
            >
              {item.name}
            </Link>
          ))}
        </nav>

      <div className="flex items-center gap-4">
        <Button variant="ghost" className="hidden md:flex text-sm border border-white/10 hover:border-accent rounded-full px-6">
          Démarrer un projet
        </Button>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-6 h-6" />
        </Button>
      </div>
    </motion.header>
  );
}
