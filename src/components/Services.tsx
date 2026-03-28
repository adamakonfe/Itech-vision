import { motion } from "framer-motion";
import { Camera, Network, Shield, Sun, Wifi, Server } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Équipements Informatiques",
    description:
      "Vente de caméras, switch, routeurs, access points, répéteurs WiFi, antennes. Marques : Grandstream, Ubiquiti, Cisco et plus.",
  },
  {
    icon: Network,
    title: "Câblage Réseau & Énergie",
    description:
      "Fourreautage, câblage structuré, installation complète de vos infrastructures réseau et électriques pour une connectivité optimale.",
  },
  {
    icon: Shield,
    title: "Systèmes de Sécurité",
    description:
      "Installation d'alarmes incendie, contrôle d'accès biométrique, vidéosurveillance HD/IP pour protéger vos locaux.",
  },
  {
    icon: Sun,
    title: "Énergie Solaire",
    description:
      "Conception et installation de systèmes solaires photovoltaïques pour réduire vos coûts énergétiques durablement.",
  },
  {
    icon: Wifi,
    title: "Solutions Internet & WiFi",
    description:
      "Mise en place de WiFi Zone pour entreprises, hôtels, espaces publics. Couverture fiable et sécurisée.",
  },
  {
    icon: Camera,
    title: "Vidéosurveillance",
    description:
      "Systèmes de vidéosurveillance IP haute définition avec accès à distance, stockage cloud et analyse intelligente.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Nos Services
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-4">
            Des solutions <span className="text-secondary">complètes</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            De la fourniture d'équipements à l'installation complète, nous couvrons 
            tous vos besoins en technologie et énergie.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-lg"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-secondary/10 transition-colors">
                <service.icon size={28} className="text-primary group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
