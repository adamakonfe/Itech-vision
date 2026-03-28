import logo from "@/assets/logo.jpeg";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img src={logo} alt="Itech Vision" className="h-12 w-auto rounded mb-4" />
            <p className="text-primary-foreground/70 leading-relaxed">
              Votre partenaire de confiance en solutions technologiques et énergétiques en Côte d'Ivoire.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-primary-foreground/70">
              <li>Équipements informatiques</li>
              <li>Câblage réseau & énergie</li>
              <li>Systèmes de sécurité</li>
              <li>Énergie solaire</li>
              <li>Solutions WiFi</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              {[
                { label: "Accueil", href: "#accueil" },
                { label: "Services", href: "#services" },
                { label: "À propos", href: "#apropos" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-primary-foreground/50 text-sm">
          © {new Date().getFullYear()} Itech-Vision. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
