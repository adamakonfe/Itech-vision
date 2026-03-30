import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.jpeg";

const navLinks = [
  { label: "Accueil", href: "/", isRoute: true },
  { label: "Services", href: "/#services", isRoute: false },
  { label: "À propos", href: "/#apropos", isRoute: false },
  { label: "FAQ", href: "/faq", isRoute: true },
  { label: "Contact", href: "/contact", isRoute: true },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const getHref = (link: typeof navLinks[0]) => {
    if (link.isRoute) return link.href;
    if (isHome) return link.href.replace("/", "");
    return link.href;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Itech Vision" className="h-10 md:h-12 w-auto rounded" />
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={getHref(l.href)}
                className="text-sm font-medium text-foreground/80 hover:text-secondary transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={getHref("/#contact")}
          className="hidden md:inline-flex items-center px-5 py-2.5 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Demander un devis
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-foreground"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-b border-border px-4 pb-4">
          <ul className="flex flex-col gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={getHref(l.href)}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-foreground/80 hover:text-secondary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={getHref("/#contact")}
            onClick={() => setOpen(false)}
            className="mt-3 block text-center px-5 py-2.5 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm"
          >
            Demander un devis
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
