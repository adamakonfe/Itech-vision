import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.jpeg";

const navLinks = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Formations", href: "/formations" },
  { label: "À propos", href: "/apropos" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl shadow-md shadow-black/10 border-b border-border"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Itech Vision" className="h-14 md:h-16 w-auto rounded" />
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => {
            const isActive = location.pathname === l.href;
            return (
              <li key={l.href} className="relative">
                <Link
                  to={l.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-secondary"
                      : "text-foreground/80 hover:text-secondary"
                  }`}
                >
                  {l.label}
                </Link>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-secondary rounded-full"
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Desktop right actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+22625655973"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-secondary transition-colors"
          >
            <Phone size={14} />
            +226 25 65 59 73
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-secondary text-white font-semibold text-sm hover:bg-secondary/90 transition-all duration-200 hover:scale-105 active:scale-95 shadow-md shadow-secondary/20"
          >
            Devis gratuit
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-foreground hover:bg-muted transition-colors"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-card border-b border-border overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2">
              <ul className="flex flex-col gap-1">
                {navLinks.map((l) => {
                  const isActive = location.pathname === l.href;
                  return (
                    <li key={l.href}>
                      <Link
                        to={l.href}
                        onClick={() => setOpen(false)}
                        className={`block py-2.5 px-3 rounded-lg font-medium transition-colors ${
                          isActive
                            ? "text-secondary bg-secondary/10"
                            : "text-foreground/80 hover:text-secondary hover:bg-muted"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-3 block text-center px-5 py-3 rounded-xl bg-secondary text-white font-semibold text-sm"
              >
                Demander un devis gratuit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
