import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="section-padding bg-muted/50">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-4">
            Parlons de votre <span className="text-secondary">projet</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Obtenez un devis gratuit en moins de 24h. Notre équipe est à votre écoute.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Phone size={22} className="text-secondary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">Téléphone</h4>
                <p className="text-muted-foreground">+225 XX XX XX XX XX</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Mail size={22} className="text-secondary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">Email</h4>
                <p className="text-muted-foreground">contact@itech-vision.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MapPin size={22} className="text-secondary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">Adresse</h4>
                <p className="text-muted-foreground">Abidjan, Côte d'Ivoire</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-card rounded-2xl p-8 border border-border"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Nom complet
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                  placeholder="votre@email.com"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Téléphone
              </label>
              <input
                type="tel"
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
                placeholder="+225 XX XX XX XX XX"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Service souhaité
              </label>
              <select
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
              >
                <option value="">Sélectionnez un service</option>
                <option>Équipements informatiques</option>
                <option>Câblage réseau & énergie</option>
                <option>Systèmes de sécurité</option>
                <option>Énergie solaire</option>
                <option>Solutions WiFi</option>
                <option>Autre</option>
              </select>
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Message
              </label>
              <textarea
                rows={4}
                required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                placeholder="Décrivez votre projet..."
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              {submitted ? "Message envoyé ✓" : (
                <>
                  Envoyer le message
                  <Send size={18} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
