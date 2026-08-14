import { Link } from "react-router-dom";
<<<<<<< HEAD
=======
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
>>>>>>> 9fdad5d (integration de l'onglet formation)
import logo from "@/assets/logo.jpeg";
import { servicesData } from "@/data/services";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter / contact bar */}
      <div className="border-b border-primary-foreground/10 py-10">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
<<<<<<< HEAD
            <img src={logo} alt="Itech Vision" className="h-12 w-auto rounded mb-4" />
            <p className="text-primary-foreground/70 leading-relaxed">
              Votre partenaire de confiance en solutions technologiques et énergétiques au Burkina Faso.
=======
            <h3 className="font-heading font-bold text-xl text-white mb-1">
              Besoin d'un conseil technique ?
            </h3>
            <p className="text-primary-foreground/60 text-sm">
              Notre équipe est disponible du lundi au samedi, 8h–18h.
>>>>>>> 9fdad5d (integration de l'onglet formation)
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-white font-semibold text-sm hover:bg-secondary/90 transition-all shrink-0 hover:scale-105"
          >
            Nous contacter <ArrowRight size={16} />
          </Link>
        </div>
      </div>

<<<<<<< HEAD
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
=======
      {/* Main footer */}
      <div className="container mx-auto py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src={logo} alt="Itech Vision" className="h-12 w-auto rounded mb-4" />
            <p className="text-primary-foreground/60 leading-relaxed text-sm">
              Votre partenaire de confiance en solutions technologiques et énergétiques au Burkina Faso.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3 mt-5">
              {[
                { Icon: Facebook, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: Linkedin, href: "#" },
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-secondary hover:text-white transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
>>>>>>> 9fdad5d (integration de l'onglet formation)
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-base mb-5 text-white">Services</h4>
            <ul className="space-y-3">
              {[
<<<<<<< HEAD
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
=======
                { label: "Équipements informatiques", href: "/services/equipements-informatiques" },
                { label: "Câblage réseau & énergie", href: "/services/cablage-reseau-energie" },
                { label: "Systèmes de sécurité", href: "/services/systemes-securite" },
                { label: "Énergie solaire", href: "/services/energie-solaire" },
                { label: "Solutions WiFi", href: "/services/solutions-wifi" },
              ].map((s) => (
                <li key={s.href}>
                  <Link
                    to={s.href}
                    className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm"
                  >
                    {s.label}
>>>>>>> 9fdad5d (integration de l'onglet formation)
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-base mb-5 text-white">Liens rapides</h4>
            <ul className="space-y-3">
              {[
                { label: "Accueil", href: "/" },
                { label: "Formations", href: "/formations" },
                { label: "À propos", href: "/apropos" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-base mb-5 text-white">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-secondary shrink-0 mt-0.5" />
                <span className="text-primary-foreground/60 text-sm">
                  Ouagadougou, Burkina Faso
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-secondary shrink-0" />
                <a href="tel:+22625655973" className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm">
                  +226 25 65 59 73
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-secondary shrink-0" />
                <a href="mailto:itechvisionbf@gmail.com" className="text-primary-foreground/60 hover:text-secondary transition-colors text-sm">
                  itechvisionbf@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-primary-foreground/40 text-sm">
          <span>© {year} Itech-Vision. Tous droits réservés.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
