import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_CONTACT = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const TEMPLATE_FORMATION = import.meta.env.VITE_EMAILJS_TEMPLATE_FORMATION_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const COMPANY = {
  name: "iTech Vision",
  email: "itechvisionbf@gmail.com",
  phones: ["+226 25 65 59 73", "+226 70 44 30 75", "+226 57 76 86 58"],
  address: "Ouagadougou, Burkina Faso",
  website: "https://itechvision.com",
};

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface FormationFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  experience: string;
  motivation: string;
}

function formatDate(): string {
  return new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateShort(): string {
  return new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function getServiceLabel(service: string): string {
  const labels: Record<string, string> = {
    "Équipements informatiques": "Équipements Informatiques",
    "Câblage réseau & énergie": "Câblage Réseau & Énergie",
    "Systèmes de sécurité": "Systèmes de Sécurité",
    "Énergie solaire": "Énergie Solaire",
    "Solutions WiFi": "Solutions WiFi",
    "Autre": "Autre demande",
  };
  return labels[service] || service;
}

function getExperienceLabel(experience: string): string {
  const labels: Record<string, string> = {
    debutant: "Débutant - Aucune expérience",
    elementaire: "Élémentaire - Quelques bases",
    intermediaire: "Intermédiaire - Expérience pratique",
    avance: "Avancé - Confirmé",
  };
  return labels[experience] || experience;
}

export async function sendContactEmail(data: ContactFormData): Promise<void> {
  const serviceLabel = getServiceLabel(data.service);
  const date = formatDate();
  const dateShort = formatDateShort();

  const reference = `REF-${Date.now().toString(36).toUpperCase()}`;

  const templateParams = {
    from_name: data.name,
    from_email: data.email,
    phone: data.phone,
    service: serviceLabel,
    message: data.message,
    date,
    date_short: dateShort,
    subject: `[${COMPANY.name}] Nouvelle demande - ${serviceLabel}`,
    reply_to: data.email,
    company_name: COMPANY.name,
    company_email: COMPANY.email,
    company_phone: COMPANY.phones[0],
    company_address: COMPANY.address,
    reference,
    admin_title: `Nouvelle demande de contact`,
    admin_summary: `${data.name} a soumis une demande concernant "${serviceLabel}".`,
    admin_contact_card: `${data.name} | ${data.phone} | ${data.email}`,
    admin_actions: `1. Répondre à ${data.name} sous 24h\n2. Rappeler au ${data.phone} si pas de réponse email`,
  };

  await emailjs.send(SERVICE_ID, TEMPLATE_CONTACT, templateParams, PUBLIC_KEY);
}

export interface FormationEmailData {
  title: string;
  inscriptionFee: string;
  modulePrice: string;
  nextSession: string;
}

export async function sendFormationEmail(data: FormationFormData, formation: FormationEmailData): Promise<void> {
  const experienceLabel = getExperienceLabel(data.experience);
  const date = formatDate();
  const dateShort = formatDateShort();
  const reference = `FORM-${Date.now().toString(36).toUpperCase()}`;

  const adminMessage = [
    `NOUVELLE INSCRIPTION - ${formation.title}`,
    ``,
    `Date : ${date}`,
    `Référence : ${reference}`,
    ``,
    `--- INSCRIT(E) ---`,
    `Nom complet : ${data.name}`,
    `Email : ${data.email}`,
    `Téléphone : ${data.phone}`,
    `Entreprise : ${data.company || "Non renseigné"}`,
    ``,
    `--- PROFIL ---`,
    `Niveau d'expérience : ${experienceLabel}`,
    `Motivation : ${data.motivation || "Non renseignée"}`,
    ``,
    `--- FORMATION ---`,
    `Intitulé : ${formation.title}`,
    `Prochaine session : ${formation.nextSession}`,
    `Frais d'inscription : ${formation.inscriptionFee}`,
    `Coût par module : ${formation.modulePrice}`,
    ``,
    `--- ACTIONS ---`,
    `1. Appeler ${data.name} au ${data.phone} pour confirmer`,
    `2. Envoyer les modalités de paiement`,
    `3. Inscrire sur la liste des participants`,
  ].join("\n");

  const templateParams = {
    from_name: data.name,
    from_email: data.email,
    phone: data.phone,
    company: data.company || "Non renseigné",
    experience: experienceLabel,
    motivation: data.motivation || "Non renseignée",
    formation: formation.title,
    inscription_fee: formation.inscriptionFee,
    module_price: formation.modulePrice,
    next_session: formation.nextSession,
    date,
    date_short: dateShort,
    subject: `[${COMPANY.name}] Nouvelle inscription - ${formation.title}`,
    reply_to: data.email,
    company_name: COMPANY.name,
    company_email: COMPANY.email,
    company_phone: COMPANY.phones[0],
    company_address: COMPANY.address,
    reference,
    admin_message: adminMessage,
    admin_title: `Nouvelle inscription - ${formation.title}`,
    admin_summary: `${data.name} s'est inscrit(e) à la formation "${formation.title}" — session du ${formation.nextSession}.`,
    admin_contact_card: `${data.name} | ${data.phone} | ${data.email}`,
    admin_profile: `Niveau : ${experienceLabel} | Entreprise : ${data.company || "Non renseigné"}`,
    admin_pricing: `Inscription : ${formation.inscriptionFee} | Par module : ${formation.modulePrice}`,
    admin_actions: `1. Appeler ${data.name} au ${data.phone} pour confirmer\n2. Envoyer les modalités de paiement\n3. Inscrire sur la liste des participants`,
  };

  await emailjs.send(SERVICE_ID, TEMPLATE_FORMATION, templateParams, PUBLIC_KEY);
}
