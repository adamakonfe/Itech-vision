import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amadou Diallo",
    role: "Directeur Général",
    company: "Groupe ADB",
    initials: "AD",
    color: "from-blue-500 to-blue-700",
    text: "Itech-Vision a transformé notre infrastructure réseau. Leur expertise en câblage et solutions WiFi a permis de connecter nos 3 sites avec une fiabilité remarquable. Un partenaire de confiance.",
    rating: 5,
  },
  {
    name: "Fatou Camara",
    role: "Responsable Sécurité",
    company: "Hôtel Riviera",
    initials: "FC",
    color: "from-purple-500 to-purple-700",
    text: "L'installation de vidéosurveillance réalisée par Itech-Vision dépasse nos attentes. Qualité d'image exceptionnelle, accès à distance fluide et un SAV toujours réactif.",
    rating: 5,
  },
  {
    name: "Ibrahim Koné",
    role: "Gérant",
    company: "Supermarché Étoile",
    initials: "IK",
    color: "from-orange-500 to-orange-700",
    text: "Grâce au système solaire installé par Itech-Vision, nous avons réduit notre facture d'électricité de 60%. L'investissement a été rentabilisé en moins de 2 ans.",
    rating: 5,
  },
  {
    name: "Marie Touré",
    role: "DSI",
    company: "Cabinet MedPlus",
    initials: "MT",
    color: "from-teal-500 to-teal-700",
    text: "De l'équipement au câblage en passant par la sécurité, Itech-Vision a géré l'ensemble de notre projet IT. Professionnalisme et respect des délais exemplaires.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="temoignages" className="section-padding bg-primary text-primary-foreground overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }} />
      <motion.div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Témoignages
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mt-3 mb-4">
            Ce que disent nos <span className="text-secondary">clients</span>
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-lg">
            La satisfaction de nos clients est notre meilleure carte de visite.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
<<<<<<< HEAD
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="relative p-8 rounded-2xl bg-card border border-border hover:border-secondary/40 transition-all duration-300 hover:shadow-lg"
=======
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-secondary/40 hover:bg-white/8 transition-all duration-300 backdrop-blur-sm"
>>>>>>> 9fdad5d (integration de l'onglet formation)
            >
              <Quote size={36} className="absolute top-6 right-6 text-secondary/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={16}
                    className={s < t.rating ? "fill-secondary text-secondary" : "text-white/20"}
                  />
                ))}
              </div>

              <p className="text-primary-foreground/85 leading-relaxed mb-6 italic text-base">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="font-heading font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-primary-foreground/60">
                    {t.role} — {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
