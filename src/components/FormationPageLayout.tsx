import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import type { FormationData } from "@/data/formations";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { sendFormationEmail } from "@/services/emailService";
import type { FormationEmailData } from "@/services/emailService";

interface FormationPageLayoutProps {
  formation: FormationData;
  prevFormation?: FormationData;
  nextFormation?: FormationData;
}

const FormationPageLayout = ({ formation, prevFormation, nextFormation }: FormationPageLayoutProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    experience: "",
    motivation: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formationEmailData: FormationEmailData = {
        title: formation.title,
        inscriptionFee: formation.inscriptionFee,
        modulePrice: formation.modulePrice,
        nextSession: formation.nextSession,
      };
      await sendFormationEmail(formData, formationEmailData);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", company: "", experience: "", motivation: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero with image */}
      <section className="relative pt-20 min-h-[65vh] flex items-end overflow-hidden">
        <img
          src={formation.image}
          alt={formation.title}
          className="absolute inset-0 w-full h-full object-cover"
          width={1280}
          height={720}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/20" />
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "linear-gradient(hsl(var(--secondary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--secondary)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div className="container mx-auto relative z-10 pb-16 pt-32">
          <Link
            to="/formations"
            className="inline-flex items-center gap-2 text-white/60 hover:text-secondary transition-colors mb-8 text-sm"
          >
            <ArrowLeft size={16} />
            Retour aux formations
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 shadow-lg shadow-secondary/30">
              <formation.icon size={32} className="text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
              {formation.title}
            </h1>
            <p className="text-xl text-white/75 max-w-2xl mb-6">{formation.heroSubtitle}</p>
            <div className="flex flex-wrap gap-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium backdrop-blur-sm">
                <Calendar size={16} className="text-secondary" />
                Prochaine session : {formation.nextSession}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Description + Program */}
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
                À propos de la formation
              </span>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Présentation de la <span className="text-secondary">formation</span>
              </h2>
              {formation.description.map((p, i) => (
                <p key={i} className="text-muted-foreground text-lg leading-relaxed mb-4">
                  {p}
                </p>
              ))}

              <div className="mt-8 p-6 rounded-2xl bg-muted/50 border border-border">
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                  Prérequis
                </h3>
                <ul className="space-y-2">
                  {formation.prerequisites.map((p, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 size={16} className="text-secondary shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 p-6 rounded-2xl bg-secondary/5 border border-secondary/20">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Frais d'inscription</p>
                    <p className="text-3xl font-heading font-bold text-secondary">{formation.inscriptionFee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Coût par module</p>
                    <p className="text-3xl font-heading font-bold text-secondary">{formation.modulePrice}</p>
                    <p className="text-xs text-muted-foreground mt-1">Payable par tranche</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Program */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
                Programme
              </span>
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">
                Contenu de la <span className="text-secondary">formation</span>
              </h2>
              <ul className="space-y-4">
                {formation.program.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-secondary/15 flex items-center justify-center shrink-0">
                      <span className="text-secondary font-bold text-sm">{i + 1}</span>
                    </div>
                    <span className="text-foreground pt-1">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="section-padding bg-muted/50" id="inscription">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
              Inscription
            </span>
            <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
              Inscrivez-vous à cette <span className="text-secondary">formation</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Remplissez le formulaire ci-dessous pour réserver votre place.
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-8 border border-border shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="Votre nom complet"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="votre@email.com"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="+226 XX XX XX XX"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Entreprise / Organisation
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="Nom de votre entreprise"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Niveau d'expérience *
              </label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
              >
                <option value="">Sélectionnez votre niveau</option>
                <option value="debutant">Débutant - Aucune expérience</option>
                <option value="elementaire">Élémentaire - Quelques bases</option>
                <option value="intermediaire">Intermédiaire - Expérience pratique</option>
                <option value="avance">Avancé - Confirme</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Message / Motivation
              </label>
              <textarea
                name="motivation"
                value={formData.motivation}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                placeholder="Pourquoi souhaitez-vous suivre cette formation ?"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                "Inscription en cours..."
              ) : submitted ? (
                "Inscription envoyée ✓"
              ) : (
                <>
                  S'inscrire à la formation
                  <Send size={18} />
                </>
              )}
            </button>

            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-center text-sm text-green-600"
              >
                Votre inscription a été enregistrée. Nous vous contacterons bientôt pour confirmer votre place.
              </motion.p>
            )}
          </motion.form>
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
              Une question sur cette formation ?
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 max-w-xl mx-auto">
              Contactez-nous pour plus d'informations ou pour un formation personnalisée en entreprise.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-secondary text-white font-semibold hover:bg-secondary/90 transition-all hover:scale-105 shadow-lg shadow-secondary/30"
            >
              Nous contacter
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Nav between formations */}
      <section className="py-10 bg-muted/40 border-t border-border">
        <div className="container mx-auto flex justify-between items-center">
          {prevFormation ? (
            <Link
              to={`/formations/${prevFormation.slug}`}
              className="group flex items-center gap-3 text-muted-foreground hover:text-secondary transition-colors"
            >
              <div className="w-10 h-10 rounded-xl border border-border flex items-center justify-center group-hover:border-secondary/50 group-hover:bg-secondary/10 transition-all">
                <ArrowLeft size={18} />
              </div>
              <div className="hidden sm:block">
                <p className="text-xs text-muted-foreground/60 mb-0.5">Précédent</p>
                <p className="font-medium text-foreground group-hover:text-secondary transition-colors text-sm">{prevFormation.title}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextFormation ? (
            <Link
              to={`/formations/${nextFormation.slug}`}
              className="group flex items-center gap-3 text-muted-foreground hover:text-secondary transition-colors"
            >
              <div className="hidden sm:block text-right">
                <p className="text-xs text-muted-foreground/60 mb-0.5">Suivant</p>
                <p className="font-medium text-foreground group-hover:text-secondary transition-colors text-sm">{nextFormation.title}</p>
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

export default FormationPageLayout;
