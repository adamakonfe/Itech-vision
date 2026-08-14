import { motion, useScroll, useTransform } from "framer-motion";
<<<<<<< HEAD
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Wifi, Zap } from "lucide-react";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.8, 0.95]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
      </motion.div>
      <motion.div className="absolute inset-0 bg-primary" style={{ opacity: overlayOpacity }} />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-secondary/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      <motion.div
        className="container mx-auto relative z-10 pt-20"
        style={{ y: contentY, opacity: contentOpacity }}
=======
import { ArrowRight, Shield, Wifi, Zap, ChevronDown } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { icon: Shield, label: "Sécurité", value: "100%" },
  { icon: Wifi, label: "Connectivité", value: "24/7" },
  { icon: Zap, label: "Énergie", value: "Solaire" },
];

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="accueil"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover scale-110"
          width={1920}
          height={1080}
        />
      </motion.div>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/75 to-primary/60" />
      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--secondary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--secondary)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-secondary/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/4 w-48 h-48 rounded-full bg-secondary/15 blur-2xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <motion.div
        className="container mx-auto relative z-10 pt-20"
        style={{ opacity }}
>>>>>>> 9fdad5d (integration de l'onglet formation)
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
<<<<<<< HEAD
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-6 border border-secondary/30 backdrop-blur-sm">
              <Zap size={14} />
              Technologie & Énergie
=======
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/20 text-white text-sm font-medium mb-6 border border-secondary/40 backdrop-blur-sm">
              <Zap size={14} className="text-secondary" />
              Technologie &amp; Énergie — Burkina Faso
>>>>>>> 9fdad5d (integration de l'onglet formation)
            </span>
          </motion.div>

          <motion.h1
<<<<<<< HEAD
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground leading-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
=======
            className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
>>>>>>> 9fdad5d (integration de l'onglet formation)
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            Connectez.{" "}
            <span className="text-secondary">Sécurisez.</span>
            <br />
            Gagnez en{" "}
            <span className="relative inline-block">
              autonomie.
              <motion.span
                className="absolute -bottom-1 left-0 h-1 bg-secondary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.9 }}
              />
            </span>
          </motion.h1>

          <motion.p
<<<<<<< HEAD
            className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
=======
            className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
>>>>>>> 9fdad5d (integration de l'onglet formation)
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Itech-Vision conçoit, installe et maintient vos infrastructures réseau,
            systèmes de sécurité et solutions solaires. De l'équipement à la mise en service,
            nous sommes votre partenaire de confiance.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to="/contact"
<<<<<<< HEAD
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold text-base hover:shadow-[var(--glow-orange)] hover:scale-105 transition-all duration-300"
            >
              Demander un devis gratuit
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-primary-foreground/30 text-primary-foreground font-semibold text-base hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-all duration-300"
=======
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-secondary text-white font-semibold text-base hover:bg-secondary/90 transition-all duration-200 shadow-lg shadow-secondary/30 hover:shadow-secondary/50 hover:scale-105 active:scale-95"
            >
              Demander un devis gratuit
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold text-base hover:bg-white/10 hover:border-white/50 transition-all duration-200 backdrop-blur-sm"
>>>>>>> 9fdad5d (integration de l'onglet formation)
            >
              Découvrir nos services
            </Link>
          </motion.div>

          {/* Quick stats */}
          <motion.div
<<<<<<< HEAD
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {[
              { icon: Shield, label: "Sécurité", value: "100%" },
              { icon: Wifi, label: "Connectivité", value: "24/7" },
              { icon: Zap, label: "Énergie", value: "Solaire" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
              >
                <stat.icon size={20} className="mx-auto mb-2 text-secondary" />
                <div className="text-2xl font-heading font-bold text-primary-foreground">{stat.value}</div>
                <div className="text-xs text-primary-foreground/60">{stat.label}</div>
              </motion.div>
=======
            className="mt-16 flex flex-wrap gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/20 border border-secondary/30 flex items-center justify-center backdrop-blur-sm">
                  <stat.icon size={18} className="text-secondary" />
                </div>
                <div>
                  <div className="text-xl font-heading font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-white/60">{stat.label}</div>
                </div>
              </div>
>>>>>>> 9fdad5d (integration de l'onglet formation)
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
<<<<<<< HEAD
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-secondary"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
=======
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-white/50 text-xs font-medium uppercase tracking-wider">Défiler</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-white/50" />
        </motion.div>
>>>>>>> 9fdad5d (integration de l'onglet formation)
      </motion.div>
    </section>
  );
};

export default Hero;
