import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import type { ServiceData } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ServicePageLayoutProps {
  service: ServiceData;
  prevService?: ServiceData;
  nextService?: ServiceData;
}

const ServicePageLayout = ({ service, prevService, nextService }: ServicePageLayoutProps) => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero with image */}
      <section className="relative pt-20 min-h-[60vh] flex items-end overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
          width={1280}
          height={720}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/30" />
        <div className="container mx-auto relative z-10 pb-16 pt-32">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-secondary transition-colors mb-8 text-sm"
          >
            <ArrowLeft size={16} />
            Retour aux services
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary/20 backdrop-blur-sm flex items-center justify-center mb-6">
              <service.icon size={32} className="text-secondary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary-foreground mb-4">
              {service.title}
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-2xl">
              {service.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Description + Features */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Présentation du <span className="text-secondary">service</span>
              </h2>
              {service.description.map((p, i) => (
                <p key={i} className="text-muted-foreground text-lg leading-relaxed mb-4">
                  {p}
                </p>
              ))}
              {service.brands && (
                <div className="mt-8">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                    Marques partenaires
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {service.brands.map((brand) => (
                      <span
                        key={brand}
                        className="px-4 py-2 rounded-lg bg-muted text-foreground text-sm font-medium border border-border"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Ce que nous <span className="text-secondary">proposons</span>
              </h2>
              <ul className="space-y-4">
                {service.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-secondary mt-0.5 shrink-0" />
                    <span className="text-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image gallery */}
      <section className="bg-muted/30">
        <div className="container mx-auto py-16">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-8 text-center">
            Nos <span className="text-secondary">réalisations</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {(service.images || [service.image]).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-2xl overflow-hidden shadow-lg"
              >
                <img
                  src={img}
                  alt={`${service.title} - image ${i + 1}`}
                  className="w-full h-56 md:h-64 object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width={1280}
                  height={720}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Intéressé par ce service ?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Contactez-nous dès maintenant pour obtenir un devis gratuit et personnalisé.
            </p>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Demander un devis gratuit
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Nav between services */}
      <section className="py-12 bg-muted/30 border-t border-border">
        <div className="container mx-auto flex justify-between items-center">
          {prevService ? (
            <Link
              to={`/services/${prevService.slug}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="hidden sm:inline">{prevService.title}</span>
              <span className="sm:hidden">Précédent</span>
            </Link>
          ) : (
            <div />
          )}
          {nextService ? (
            <Link
              to={`/services/${nextService.slug}`}
              className="flex items-center gap-2 text-muted-foreground hover:text-secondary transition-colors"
            >
              <span className="hidden sm:inline">{nextService.title}</span>
              <span className="sm:hidden">Suivant</span>
              <ArrowRight size={18} />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicePageLayout;
