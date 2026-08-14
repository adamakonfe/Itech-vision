import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import type { ServiceData } from "@/data/services";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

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
      <section className="relative pt-20 min-h-[65vh] flex items-end overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover"
          width={1280}
          height={720}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/20" />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "linear-gradient(hsl(var(--secondary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--secondary)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div className="container mx-auto relative z-10 pb-16 pt-32">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-white/60 hover:text-secondary transition-colors mb-8 text-sm"
          >
            <ArrowLeft size={16} />
            Retour aux services
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 shadow-lg shadow-secondary/30">
              <service.icon size={32} className="text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
              {service.title}
            </h1>
            <p className="text-xl text-white/75 max-w-2xl">{service.heroSubtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Description + Features */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
                À propos du service
              </span>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Présentation du <span className="text-secondary">service</span>
              </h2>
              {service.description.map((p, i) => (
                <p key={i} className="text-muted-foreground text-lg leading-relaxed mb-4">
                  {p}
                </p>
              ))}
              {service.brands && (
                <div className="mt-8 p-6 rounded-2xl bg-muted/50 border border-border">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                    Marques partenaires
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {service.brands.map((brand) => (
                      <span
                        key={brand}
                        className="px-4 py-2 rounded-lg bg-card text-foreground text-sm font-medium border border-border hover:border-secondary/40 transition-colors"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
                Ce que nous proposons
              </span>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Nos <span className="text-secondary">prestations</span>
              </h2>
              <ul className="space-y-4">
                {service.features.map((f, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-secondary/15 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 size={14} className="text-secondary" />
                    </div>
                    <span className="text-foreground">{f}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

<<<<<<< HEAD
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
=======
      {/* Image showcase */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto">
          <motion.div
            className="rounded-2xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-64 md:h-[28rem] object-cover"
              loading="lazy"
              width={1280}
              height={720}
            />
          </motion.div>
>>>>>>> 9fdad5d (integration de l'onglet formation)
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }} />
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Intéressé par ce service ?
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
              Contactez-nous dès maintenant pour obtenir un devis gratuit et personnalisé,
              adapté à vos besoins spécifiques.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-secondary text-white font-semibold hover:bg-secondary/90 transition-all hover:scale-105 shadow-lg shadow-secondary/30"
              >
                Demander un devis gratuit
                <ArrowRight size={18} />
              </Link>
              <a
                href="tel:+22500000000"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 hover:border-white/50 transition-all"
              >
                <Phone size={18} />
                Nous appeler
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Nav between services */}
      <section className="py-10 bg-muted/40 border-t border-border">
        <div className="container mx-auto flex justify-between items-center">
          {prevService ? (
            <Link
              to={`/services/${prevService.slug}`}
              className="group flex items-center gap-3 text-muted-foreground hover:text-secondary transition-colors"
            >
              <div className="w-10 h-10 rounded-xl border border-border flex items-center justify-center group-hover:border-secondary/50 group-hover:bg-secondary/10 transition-all">
                <ArrowLeft size={18} />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs text-muted-foreground/60 mb-0.5">Précédent</p>
                <p className="font-medium text-foreground group-hover:text-secondary transition-colors text-sm">{prevService.title}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextService ? (
            <Link
              to={`/services/${nextService.slug}`}
              className="group flex items-center gap-3 text-muted-foreground hover:text-secondary transition-colors"
            >
              <div className="hidden sm:block text-right">
                <p className="text-xs text-muted-foreground/60 mb-0.5">Suivant</p>
                <p className="font-medium text-foreground group-hover:text-secondary transition-colors text-sm">{nextService.title}</p>
              </div>
              <div className="w-10 h-10 rounded-xl border border-border flex items-center justify-center group-hover:border-secondary/50 group-hover:bg-secondary/10 transition-all">
                <ArrowRight size={18} />
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServicePageLayout;
