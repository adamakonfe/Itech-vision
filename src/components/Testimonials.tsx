import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amadou Diallo",
    role: "Directeur Général",
    company: "Groupe ADB",
    text: "Itech-Vision a transformé notre infrastructure réseau. Leur expertise en câblage et solutions WiFi a permis de connecter nos 3 sites avec une fiabilité remarquable. Un partenaire de confiance.",
    rating: 5,
  },
  {
    name: "Fatou Camara",
    role: "Responsable Sécurité",
    company: "Hôtel Riviera",
    text: "L'installation de vidéosurveillance réalisée par Itech-Vision dépasse nos attentes. Qualité d'image exceptionnelle, accès à distance fluide et un SAV toujours réactif.",
    rating: 5,
  },
  {
    name: "Ibrahim Koné",
    role: "Gérant",
    company: "Supermarché Étoile",
    text: "Grâce au système solaire installé par Itech-Vision, nous avons réduit notre facture d'électricité de 60%. L'investissement a été rentabilisé en moins de 2 ans.",
    rating: 5,
  },
  {
    name: "Marie Touré",
    role: "DSI",
    company: "Cabinet MedPlus",
    text: "De l'équipement au câblage en passant par la sécurité, Itech-Vision a géré l'ensemble de notre projet IT. Professionnalisme et respect des délais exemplaires.",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section id="temoignages" className="section-padding bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Témoignages
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-4">
            Ce que disent nos <span className="text-secondary">clients</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            La satisfaction de nos clients est notre meilleure carte de visite.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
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
            >
              <Quote
                size={32}
                className="absolute top-6 right-6 text-secondary/15"
              />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={16}
                    className={
                      s < t.rating
                        ? "fill-secondary text-secondary"
                        : "text-border"
                    }
                  />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-heading font-semibold text-foreground">
                  {t.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t.role} — {t.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
