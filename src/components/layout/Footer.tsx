import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-charcoal pt-32 pb-12 px-6 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <h3 className="font-display font-bold text-4xl mb-8 tracking-tighter">
              Construisons des systèmes qui comptent.
            </h3>
            <p className="text-muted-foreground max-w-sm mb-8 leading-relaxed">
              Digital, Creative & AI Agency. Nous façonnons le futur à travers des systèmes intelligents et une créativité sans compromis.
            </p>
            <div className="flex gap-4">
              {["LinkedIn", "X", "Instagram"].map((social) => (
                <a key={social} href="#" className="text-sm hover:text-accent transition-colors">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">Navigation</h4>
              <ul className="space-y-4">
                  {[
                    { name: "A propos", href: "/agence" },
                    { name: "Expertises", href: "/expertises" },
                    { name: "Intégration Odoo", href: "/expertises/odoo" },
                    { name: "Réalisations", href: "/realisations" },
                    { name: "Carrières", href: "/#carrieres" },
                    { name: "Contact", href: "/#contact" }
                  ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-accent transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>contact@maono.co</li>
              <li>Dakar, Sénégal</li>
              <li>Abidjan, Côte d'Ivoire</li>
              <li>Paris, France</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between gap-6 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
          <div>© {new Date().getFullYear()} Maono. Tous droits réservés.</div>
          <div className="flex gap-8">
            <a href="#">Mentions Légales</a>
            <a href="#">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
