import { Network, Shield, Camera, type LucideIcon } from "lucide-react";
import imgCablage from "@/assets/service-cablage.jpg";
import imgSecurite from "@/assets/service-securite.jpg";
import imgVideo from "@/assets/service-videosurveillance.jpg";

export interface FormationData {
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDesc: string;
  heroSubtitle: string;
  image: string;
  inscriptionFee: string;
  modulePrice: string;
  description: string[];
  program: string[];
  prerequisites: string[];
  nextSession: string;
}

export const formationsData: FormationData[] = [
  {
    slug: "systeme-alarme-incendie",
    icon: Shield,
    title: "Système d'Alarme Incendie",
    shortDesc: "Apprenez à installer et configurer des systèmes de détection et d'alarme incendie professionnels.",
    heroSubtitle: "Protégez les vies grâce à l'alarme incendie",
    image: imgSecurite,
    inscriptionFee: "10 000 F",
    modulePrice: "80 000 F",
    description: [
      "Cette formation vous donne les compétences pour installer, configurer et maintenir des systèmes de détection et d'alarme incendie conformes aux normes en vigueur.",
      "Vous apprendrez à dimensionner une installation, choisir les équipements adaptés et assurer la maintenance préventive et curative des systèmes.",
    ],
    program: [
      "Normes et réglementations incendie",
      "Types de détecteurs (fumée, chaleur, flamme)",
      "Centrales d'alarme et tableaux de signalisation",
      "Câblage et raccordement des dispositifs",
      "Configuration et programmation du système",
      "Mise en service et réception des installations",
      "Maintenance préventive et curative",
      "TP sur installations réelles",
    ],
    prerequisites: [
      "Connaissances de base en électricité",
      "Aucune expérience préalable requise en incendie",
    ],
    nextSession: "Septembre 2026",
  },
  {
    slug: "videosurveillance-controle-acces",
    icon: Camera,
    title: "Système de Vidéosurveillance et Contrôle d'Accès",
    shortDesc: "Maîtrisez l'installation de systèmes de vidéosurveillance IP et de contrôle d'accès biométrique.",
    heroSubtitle: "Sécurisez vos espaces avec la technologie",
    image: imgVideo,
    inscriptionFee: "10 000 F",
    modulePrice: "80 000 F",
    description: [
      "Cette formation combine les compétences en vidéosurveillance IP et en contrôle d'accès. Vous apprendrez à déployer des systèmes complets de sécurité physique pour les entreprises et institutions.",
      "Du choix du matériel à la configuration logicielle, vous maîtriserez l'ensemble du processus d'installation et de maintenance.",
    ],
    program: [
      "Introduction à la vidéosurveillance IP",
      "Choix des caméras (dômes, bullets, PTZ)",
      "Configuration de NVR et enregistrement",
      "Visionnage à distance et application mobile",
      "Systèmes de contrôle d'accès (biométrie, badge, code)",
      "Interphonie et visiophonie IP",
      "Intégration vidéosurveillance + contrôle d'accès",
      "Maintenance et dépannage",
    ],
    prerequisites: [
      "Connaissances de base en réseau informatique",
      "Notions de base en IP",
    ],
    nextSession: "Septembre 2026",
  },
  {
    slug: "integration-reseau",
    icon: Network,
    title: "Intégration Réseau",
    shortDesc: "Concevez, déployez et administrez des infrastructures réseau complètes pour entreprises.",
    heroSubtitle: "L'expertise réseau pour les professionnels",
    image: imgCablage,
    inscriptionFee: "10 000 F",
    modulePrice: "80 000 F",
    description: [
      "Cette formation vous apprend à concevoir et déployer des réseaux informatiques professionnels, du câblage structuré à la configuration des équipements actifs.",
      "Vous acquerrez les compétences nécessaires pour intégrer et maintenir une infrastructure réseau performante et sécurisée.",
    ],
    program: [
      "Architecture réseau et modèles OSI/TCP-IP",
      "Adressage IP et planification sous-réseaux",
      "Câblage structuré et normes",
      "Configuration de switchs et routeurs",
      "Protocoles de routage (RIP, OSPF)",
      "Sécurité réseau (VLAN, ACL, pare-feu)",
      "Dépannage et optimisation des performances",
      "TP sur équipements réels",
    ],
    prerequisites: [
      "Connaissances de base en informatique",
      "Familiarité avec la ligne de commande appréciée",
    ],
    nextSession: "Octobre 2026",
  },
];
