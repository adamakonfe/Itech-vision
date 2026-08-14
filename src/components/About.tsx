import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, Clock, TrendingUp } from "lucide-react";
import aboutTeam from "@/assets/about-team.png";

const strengths = [
  "Expertise multi-marques : Grandstream, Ubiquiti, Cisco",
  "Équipe technique certifiée et expérimentée",
  "Accompagnement de A à Z, du conseil à la maintenance",
  "Solutions sur mesure pour entreprises et particuliers",
  "Intervention rapide sur tout le territoire",
  "Engagement qualité et satisfaction client",
];

const stats = [
  { icon: Award, value: "500+", label: "Projets réalisés" },
  { icon: Clock, value: "10+", label: "Années d'expérience" },
  { icon: Users, value: "98%", label: "Clients satisfaits" },
  { icon: TrendingUp, value: "24/7", label: "Support technique" },
];

const About = () => {
  return (
    <section id="apropos" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
              À propos
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-6">
              Pourquoi choisir{" "}
              <span className="text-secondary">Itech-Vision</span> ?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Itech-Vision est une entreprise spécialisée dans les solutions technologiques
              et énergétiques. Depuis plus de 10 ans, nous accompagnons les entreprises et
              les particuliers dans la modernisation de leurs infrastructures avec des
              équipements de qualité et une expertise technique reconnue.
            </p>
            <ul className="space-y-4 mb-10">
              {strengths.map((s, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
<<<<<<< HEAD
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
=======
                  transition={{ delay: i * 0.08 }}
>>>>>>> 9fdad5d (integration de l'onglet formation)
                >
                  <div className="w-5 h-5 mt-0.5 shrink-0 rounded-full bg-secondary/20 flex items-center justify-center">
                    <CheckCircle2 size={14} className="text-secondary" />
                  </div>
                  <span className="text-foreground/90">{s}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right – Image + Stats */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
<<<<<<< HEAD
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "500+", label: "Projets réalisés" },
                { value: "10+", label: "Années d'expérience" },
                { value: "98%", label: "Clients satisfaits" },
                { value: "24/7", label: "Support technique" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="p-8 rounded-2xl bg-card border border-border text-center hover:border-secondary/40 hover:-translate-y-1 transition-all duration-300"
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.03 }}
=======
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8">
              <img
                src={aboutTeam}
                alt="Équipe Itech-Vision"
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
              {/* Badge over image */}
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3">
                <p className="text-white font-heading font-bold text-sm">
                  🏆 Entreprise certifiée
                </p>
                <p className="text-white/70 text-xs">Normes internationales</p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  className="p-6 rounded-2xl bg-card border border-border text-center hover:border-secondary/40 hover:shadow-lg transition-all duration-300 group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ y: -4 }}
>>>>>>> 9fdad5d (integration de l'onglet formation)
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-secondary/20 transition-colors">
                    <stat.icon size={20} className="text-secondary" />
                  </div>
                  <div className="text-3xl font-heading font-bold text-secondary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
