import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const strengths = [
  "Expertise multi-marques : Grandstream, Ubiquiti, Cisco",
  "Équipe technique certifiée et expérimentée",
  "Accompagnement de A à Z, du conseil à la maintenance",
  "Solutions sur mesure pour entreprises et particuliers",
  "Intervention rapide sur tout le territoire",
  "Engagement qualité et satisfaction client",
];

const About = () => {
  return (
    <section id="apropos" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              À propos
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-6">
              Pourquoi choisir{" "}
              <span className="text-secondary">Itech-Vision</span> ?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Itech-Vision est une entreprise spécialisée dans les solutions technologiques 
              et énergétiques. Nous accompagnons les entreprises et les particuliers dans 
              la modernisation de leurs infrastructures avec des équipements de qualité 
              et une expertise technique reconnue.
            </p>
            <ul className="space-y-4">
              {strengths.map((s, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <CheckCircle2 size={20} className="text-secondary mt-0.5 shrink-0" />
                  <span className="text-foreground">{s}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "500+", label: "Projets réalisés" },
                { value: "10+", label: "Années d'expérience" },
                { value: "98%", label: "Clients satisfaits" },
                { value: "24/7", label: "Support technique" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="p-8 rounded-2xl bg-card border border-border text-center hover:border-secondary/40 transition-colors"
                >
                  <div className="text-4xl font-heading font-bold text-secondary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
