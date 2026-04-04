import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpeg";
import { servicesData } from "@/data/services";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img src={logo} alt="Itech Vision" className="h-12 w-auto rounded mb-4" />
            <p className="text-primary-foreground/70 leading-relaxed">
              Votre partenaire de confiance en solutions technologiques et énergétiques au Burkina Faso.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              {servicesData.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              {[
                { label: "Accueil", to: "/" },
                { label: "Services", to: "/services" },
                { label: "À propos", to: "/apropos" },
                { label: "FAQ", to: "/faq" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {l.label}
                  </Link>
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
