import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";

<<<<<<< HEAD
=======
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

>>>>>>> 9fdad5d (integration de l'onglet formation)
const Services = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container mx-auto">
<<<<<<< HEAD
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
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

=======
>>>>>>> 9fdad5d (integration de l'onglet formation)
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, i) => (
            <motion.div
              key={service.slug}
<<<<<<< HEAD
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link
                to={`/services/${service.slug}`}
                className="group block rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 h-full overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-secondary/90 backdrop-blur-sm flex items-center justify-center">
                    <service.icon size={20} className="text-secondary-foreground" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
=======
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Link
                to={`/services/${service.slug}`}
                className="group block rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10 overflow-hidden h-full"
              >
                {/* Image thumbnail */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  {/* Icon badge */}
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shadow-lg">
                    <service.icon size={24} className="text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors">
>>>>>>> 9fdad5d (integration de l'onglet formation)
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
                    {service.shortDesc}
                  </p>
<<<<<<< HEAD
                  <span className="inline-flex items-center gap-1 text-secondary font-medium text-sm group-hover:gap-2 transition-all duration-300">
                    En savoir plus <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
=======
                  <span className="inline-flex items-center gap-1.5 text-secondary font-medium text-sm group-hover:gap-3 transition-all duration-200">
                    En savoir plus <ArrowRight size={16} />
>>>>>>> 9fdad5d (integration de l'onglet formation)
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-secondary text-secondary font-semibold hover:bg-secondary hover:text-white transition-all duration-200 hover:scale-105"
          >
            Voir tous nos services <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
