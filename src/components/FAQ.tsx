import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Quels types d'équipements informatiques vendez-vous ?",
    a: "Nous proposons une large gamme : caméras IP, switch managés et non-managés, routeurs, access points, répéteurs WiFi, antennes, et bien plus. Nous travaillons avec les meilleures marques comme Grandstream, Ubiquiti et Cisco.",
  },
  {
    q: "Intervenez-vous chez les particuliers et les entreprises ?",
    a: "Oui, Itech-Vision accompagne aussi bien les entreprises (PME, hôtels, institutions) que les particuliers pour tous leurs besoins en technologie et énergie.",
  },
  {
    q: "Comment fonctionne une demande de devis ?",
    a: "Remplissez simplement le formulaire de contact sur notre site. Un conseiller technique vous recontactera sous 24h pour évaluer vos besoins et vous proposer une solution adaptée avec un devis détaillé et gratuit.",
  },
  {
    q: "Proposez-vous un service de maintenance ?",
    a: "Absolument. Nous assurons la maintenance préventive et corrective de toutes nos installations : réseau, sécurité, solaire. Des contrats de maintenance sur mesure sont disponibles.",
  },
  {
    q: "Quelle est votre zone d'intervention ?",
    a: "Nous intervenons sur l'ensemble du territoire national. Pour les projets d'envergure, nous pouvons également intervenir dans la sous-région.",
  },
  {
    q: "Quels sont les avantages de l'énergie solaire pour mon entreprise ?",
    a: "L'énergie solaire réduit significativement vos factures d'électricité, assure une autonomie énergétique et contribue au développement durable. Le retour sur investissement est généralement de 3 à 5 ans.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="section-padding bg-background">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mt-3 mb-4">
            Questions fréquentes
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-secondary/40"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-secondary py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
