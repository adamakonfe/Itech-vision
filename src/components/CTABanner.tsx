import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const CTABanner = () => {
  return (
    <section className="py-20 px-4 overflow-hidden relative bg-secondary">
      {/* Decoration */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "linear-gradient(135deg, white 25%, transparent 25%), linear-gradient(225deg, white 25%, transparent 25%), linear-gradient(315deg, white 25%, transparent 25%), linear-gradient(45deg, white 25%, transparent 25%)",
        backgroundSize: "20px 20px",
      }} />
      <motion.div
        className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/10 blur-3xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 9, repeat: Infinity, delay: 2 }}
      />

      <div className="container mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
            <Zap size={14} />
            Réponse en moins de 24h
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-5">
            Prêt à transformer votre<br />infrastructure ?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
            Obtenez un audit et un devis gratuit. Notre équipe analyse vos besoins
            et vous propose la solution optimale.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-secondary font-bold text-base hover:bg-white/90 transition-all duration-200 hover:scale-105 shadow-xl"
            >
              Demander un devis gratuit <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+22500000000"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/40 text-white font-semibold text-base hover:bg-white/10 hover:border-white/70 transition-all duration-200"
            >
              Nous appeler
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
