import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { formationsData } from "@/data/formations";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

const FormationsList = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formationsData.map((formation, i) => (
            <motion.div
              key={formation.slug}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Link
                to={`/formations/${formation.slug}`}
                className="group block rounded-2xl bg-card border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10 overflow-hidden h-full"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={formation.image}
                    alt={formation.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center shadow-lg">
                    <formation.icon size={24} className="text-white" />
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-secondary transition-colors">
                    {formation.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-sm">
                    {formation.shortDesc}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Inscription</p>
                      <span className="text-secondary font-bold text-lg">{formation.inscriptionFee}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-secondary font-medium text-sm group-hover:gap-3 transition-all duration-200">
                      S'inscrire <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FormationsList;
