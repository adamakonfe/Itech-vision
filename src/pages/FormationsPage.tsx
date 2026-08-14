import Navbar from "@/components/Navbar";
import FormationsList from "@/components/FormationsList";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";
import { useEffect } from "react";

const FormationsPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "linear-gradient(hsl(var(--secondary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--secondary)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
          <div className="container mx-auto relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
                Nos Formations
              </span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-5">
                Développez vos <span className="text-secondary">compétences</span>
              </h1>
              <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
                Formations professionnelles en informatique, réseaux, sécurité et énergie solaire.
                Apprenez des experts du terrain et obtenez des compétences concrètes.
              </p>
            </motion.div>
          </div>
        </section>
        <FormationsList />
      </div>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default FormationsPage;
