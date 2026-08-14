import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import { sendContactEmail } from "@/services/emailService";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sendContactEmail(formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    } catch {
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-muted/50">
      <div className="container mx-auto">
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
<<<<<<< HEAD
                <p className="text-muted-foreground">76 05 60 49</p>
=======
                <p className="text-muted-foreground">
                  +226 25 65 59 73<br />
                  +226 70 44 30 75<br />
                  +226 57 76 86 58
                </p>
>>>>>>> 9fdad5d (integration de l'onglet formation)
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Mail size={22} className="text-secondary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">Email</h4>
                <p className="text-muted-foreground">itechvisionbf@gmail.com</p>
<<<<<<< HEAD
=======
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0">
                <MessageCircle size={22} className="text-[#25D366]" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">WhatsApp</h4>
                <a 
                  href="https://wa.me/22676056049" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-secondary transition-colors"
                >
                  +226 76 05 60 49
                </a>
>>>>>>> 9fdad5d (integration de l'onglet formation)
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <MapPin size={22} className="text-secondary" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-foreground mb-1">Adresse</h4>
                <p className="text-muted-foreground">Ouagadougou, Burkina Faso</p>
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
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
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
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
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
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50"
<<<<<<< HEAD
                placeholder="76 05 60 49"
=======
                placeholder="+226 XX XX XX XX"
>>>>>>> 9fdad5d (integration de l'onglet formation)
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Service souhaité
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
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
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none"
                placeholder="Décrivez votre projet..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                "Envoi en cours..."
              ) : submitted ? (
                "Message envoyé ✓"
              ) : (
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
