import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { motion } from "framer-motion";

const AboutPage = () => {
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
                À Propos
              </span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-5">
                Qui sommes-<span className="text-secondary">nous</span> ?
              </h1>
              <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
                Découvrez l'histoire, la mission et les valeurs d'Itech-Vision, 
                votre partenaire de confiance au Burkina Faso.
              </p>
            </motion.div>
          </div>
        </section>

        <About />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default AboutPage;
