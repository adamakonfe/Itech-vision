import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";

const ServicesPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Page hero */}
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
                Nos Services
              </span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-5">
                Solutions <span className="text-secondary">complètes</span><br />pour votre activité
              </h1>
              <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
                De la fourniture d'équipements à l'installation et la maintenance, 
                Itech-Vision couvre l'ensemble de vos besoins technologiques et énergétiques.
              </p>
            </motion.div>
          </div>
        </section>

        <Services />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServicesPage;
