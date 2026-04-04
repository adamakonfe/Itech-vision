import { Camera, Network, Shield, Sun, Wifi, Server, type LucideIcon } from "lucide-react";
import imgEquipements from "@/assets/service-equipements.jpg";
import imgEquipements2 from "@/assets/service-equipements-2.jpg";
import imgEquipements3 from "@/assets/service-equipements-3.jpg";
import imgCablage from "@/assets/service-cablage.jpg";
import imgCablage2 from "@/assets/service-cablage-2.jpg";
import imgCablage3 from "@/assets/service-cablage-3.jpg";
import imgSecurite from "@/assets/service-securite.jpg";
import imgSecurite2 from "@/assets/service-securite-2.jpg";
import imgSecurite3 from "@/assets/service-securite-3.jpg";
import imgSolaire from "@/assets/service-solaire.jpg";
import imgSolaire2 from "@/assets/service-solaire-2.jpg";
import imgSolaire3 from "@/assets/service-solaire-3.jpg";
import imgWifi from "@/assets/service-wifi.jpg";
import imgWifi2 from "@/assets/service-wifi-2.jpg";
import imgWifi3 from "@/assets/service-wifi-3.jpg";
import imgVideo from "@/assets/service-videosurveillance.jpg";
import imgVideo2 from "@/assets/service-videosurveillance-2.jpg";
import imgVideo3 from "@/assets/service-videosurveillance-3.jpg";

export interface ServiceData {
  slug: string;
  icon: LucideIcon;
  title: string;
  shortDesc: string;
  heroSubtitle: string;
  image: string;
  images: string[];
  description: string[];
  features: string[];
  brands?: string[];
}

export const servicesData: ServiceData[] = [
  {
    slug: "equipements-informatiques",
    icon: Server,
    title: "Équipements Informatiques",
    shortDesc: "Vente de caméras, switch, routeurs, access points, répéteurs WiFi, antennes.",
    heroSubtitle: "Des équipements de pointe pour votre infrastructure",
    image: imgEquipements,
    images: [imgEquipements, imgEquipements2, imgEquipements3],
    description: [
      "Itech-Vision vous propose une gamme complète d'équipements informatiques et réseau de haute qualité. Que vous soyez une entreprise, une institution ou un particulier, nous avons la solution adaptée à vos besoins.",
      "Notre catalogue comprend des caméras IP, des switch managés et non-managés, des routeurs performants, des access points, des répéteurs WiFi et des antennes professionnelles. Chaque produit est sélectionné pour sa fiabilité et ses performances.",
    ],
    features: [
      "Caméras IP haute définition (2MP, 4MP, 8MP)",
      "Switch managés et non-managés (8, 16, 24, 48 ports)",
      "Routeurs entreprise et SOHO",
      "Access Points intérieurs et extérieurs",
      "Répéteurs et extenders WiFi",
      "Antennes directionnelles et omnidirectionnelles",
      "Conseil personnalisé et dimensionnement",
      "Garantie constructeur sur tous les produits",
    ],
    brands: ["Grandstream", "Ubiquiti", "Cisco", "TP-Link", "Hikvision", "Dahua"],
  },
  {
    slug: "cablage-reseau-energie",
    icon: Network,
    title: "Câblage Réseau & Énergie",
    shortDesc: "Fourreautage, câblage structuré, installation complète de vos infrastructures.",
    heroSubtitle: "Infrastructure réseau et électrique sur mesure",
    image: imgCablage,
    images: [imgCablage, imgCablage2, imgCablage3],
    description: [
      "Le câblage structuré est le fondement de toute infrastructure IT performante. Itech-Vision conçoit et réalise vos installations de câblage réseau et énergie dans les règles de l'art.",
      "Du fourreautage à la certification des liens, en passant par la pose de chemins de câbles et l'installation des baies de brassage, nous assurons une prestation complète et conforme aux normes internationales.",
    ],
    features: [
      "Câblage cuivre Cat5e, Cat6, Cat6a",
      "Câblage fibre optique monomode et multimode",
      "Fourreautage et chemins de câbles",
      "Installation de baies de brassage",
      "Certification et tests de performance",
      "Câblage électrique et mise aux normes",
      "Plans et schémas d'installation",
      "Maintenance et dépannage réseau",
    ],
  },
  {
    slug: "systemes-securite",
    icon: Shield,
    title: "Systèmes de Sécurité",
    shortDesc: "Alarme incendie, contrôle d'accès, vidéosurveillance pour protéger vos locaux.",
    heroSubtitle: "Protection complète de vos espaces",
    image: imgSecurite,
    images: [imgSecurite, imgSecurite2, imgSecurite3],
    description: [
      "La sécurité de vos locaux est notre priorité. Itech-Vision propose des solutions de sécurité intégrées combinant vidéosurveillance, contrôle d'accès et détection incendie.",
      "Nos systèmes sont conçus pour offrir une protection maximale tout en restant simples à utiliser. Surveillance en temps réel, alertes automatiques et accès à distance depuis votre smartphone.",
    ],
    features: [
      "Vidéosurveillance IP HD avec vision nocturne",
      "Contrôle d'accès biométrique (empreinte, badge, code)",
      "Système de détection et alarme incendie",
      "Interphones et visiophones IP",
      "Barrières et portails automatiques",
      "Supervision centralisée multi-sites",
      "Enregistrement NVR/DVR avec stockage longue durée",
      "Application mobile de surveillance à distance",
    ],
  },
  {
    slug: "energie-solaire",
    icon: Sun,
    title: "Énergie Solaire",
    shortDesc: "Conception et installation de systèmes solaires photovoltaïques.",
    heroSubtitle: "L'énergie du soleil au service de votre activité",
    image: imgSolaire,
    images: [imgSolaire, imgSolaire2, imgSolaire3],
    description: [
      "Passez à l'énergie solaire avec Itech-Vision et réduisez durablement vos coûts énergétiques. Nous concevons et installons des systèmes photovoltaïques adaptés à vos besoins, que ce soit pour votre entreprise ou votre domicile.",
      "De l'étude de faisabilité à la mise en service, en passant par le dimensionnement et l'installation, notre équipe vous accompagne à chaque étape pour garantir un système performant et rentable.",
    ],
    features: [
      "Étude de faisabilité et dimensionnement",
      "Panneaux solaires monocristallins haute efficacité",
      "Onduleurs et régulateurs de charge",
      "Batteries de stockage (lithium, gel)",
      "Installation on-grid et off-grid",
      "Systèmes hybrides solaire/groupe électrogène",
      "Monitoring de production en temps réel",
      "Maintenance préventive et curative",
    ],
  },
  {
    slug: "solutions-wifi",
    icon: Wifi,
    title: "Solutions Internet & WiFi",
    shortDesc: "WiFi Zone pour entreprises, hôtels et espaces publics.",
    heroSubtitle: "Connectivité sans fil professionnelle",
    image: imgWifi,
    images: [imgWifi, imgWifi2, imgWifi3],
    description: [
      "Itech-Vision déploie des solutions WiFi professionnelles pour les entreprises, hôtels, restaurants, centres commerciaux et espaces publics. Une couverture optimale, une gestion centralisée et une sécurité renforcée.",
      "Nos solutions WiFi Zone permettent de gérer l'accès des utilisateurs, limiter la bande passante, proposer un portail captif personnalisé et analyser la fréquentation de vos espaces.",
    ],
    features: [
      "Couverture WiFi intérieure et extérieure",
      "Portail captif personnalisable",
      "Gestion de bande passante par utilisateur",
      "Authentification multi-méthodes (SMS, email, réseaux sociaux)",
      "Analyse de fréquentation et statistiques",
      "Roaming transparent entre bornes",
      "Administration cloud centralisée",
      "Support technique 24/7",
    ],
  },
  {
    slug: "videosurveillance",
    icon: Camera,
    title: "Vidéosurveillance",
    shortDesc: "Systèmes IP haute définition avec accès à distance et analyse intelligente.",
    heroSubtitle: "Surveillez vos espaces en toute sérénité",
    image: imgVideo,
    images: [imgVideo, imgVideo2, imgVideo3],
    description: [
      "Nos solutions de vidéosurveillance IP de dernière génération vous offrent une vision claire et détaillée de vos espaces, 24h/24 et 7j/7. Accédez à vos caméras depuis n'importe où via votre smartphone ou votre ordinateur.",
      "Grâce à l'analyse vidéo intelligente, détectez automatiquement les intrusions, comptez les personnes et recevez des alertes en temps réel. Un outil indispensable pour la sécurité et la gestion de vos locaux.",
    ],
    features: [
      "Caméras IP 2MP, 4MP et 8MP (4K)",
      "Vision nocturne infrarouge et ColorVu",
      "Détection de mouvement et analyse IA",
      "Stockage NVR local et cloud",
      "Accès à distance multi-plateformes",
      "Caméras dômes, bullets et PTZ",
      "Résistance aux intempéries (IP67)",
      "Installation intérieure et extérieure",
    ],
    brands: ["Hikvision", "Dahua", "Grandstream", "Ubiquiti"],
  },
];
