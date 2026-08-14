import { motion } from "framer-motion";
<<<<<<< HEAD
import brandGrandstream from "@/assets/brand-grandstream.png";
import brandUbiquiti from "@/assets/brand-ubiquiti.png";
import brandCisco from "@/assets/brand-cisco.png";
import brandTplink from "@/assets/brand-tplink.png";
import brandHikvision from "@/assets/brand-hikvision.png";
import brandDahua from "@/assets/brand-dahua.png";

const brands = [
  { name: "Grandstream", logo: brandGrandstream },
  { name: "Ubiquiti", logo: brandUbiquiti },
  { name: "Cisco", logo: brandCisco },
  { name: "TP-Link", logo: brandTplink },
  { name: "Hikvision", logo: brandHikvision },
  { name: "Dahua", logo: brandDahua },
];

const Partners = () => {
  // Double the array for seamless infinite scroll
  const duplicated = [...brands, ...brands];

  return (
    <section className="py-16 bg-muted/30 overflow-hidden">
      <div className="container mx-auto mb-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Nos Partenaires
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-3">
            Les marques qui nous font <span className="text-secondary">confiance</span>
          </h2>
        </motion.div>
      </div>

      {/* Infinite scroll marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-muted/30 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-muted/30 to-transparent z-10" />

        <motion.div
          className="flex items-center gap-16"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: { repeat: Infinity, repeatType: "loop", duration: 20, ease: "linear" },
          }}
        >
          {duplicated.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="flex-shrink-0 w-36 h-20 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-16 max-w-full object-contain"
                loading="lazy"
                width={144}
                height={80}
              />
            </div>
          ))}
        </motion.div>
=======
import "../styles/marquee.css";

const brands = [
  { name: "Ubiquiti", letter: "U" },
  { name: "Cisco", letter: "C" },
  { name: "Grandstream", letter: "G" },
  { name: "Hikvision", letter: "H" },
  { name: "Dahua", letter: "D" },
  { name: "TP-Link", letter: "T" },
  { name: "Huawei", letter: "H" },
  { name: "Mikrotik", letter: "M" },
];

const BrandCard = ({ brand }: { brand: typeof brands[0] }) => (
  <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-card border border-border mx-3 shrink-0 hover:border-secondary/50 transition-colors">
    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold font-heading">
      {brand.letter}
    </div>
    <span className="text-foreground/80 font-medium text-sm whitespace-nowrap">{brand.name}</span>
  </div>
);

const Partners = () => {
  return (
    <section className="py-16 bg-muted/40 overflow-hidden border-y border-border">
      <div className="container mx-auto mb-10 text-center">
        <motion.p
          className="text-muted-foreground text-sm uppercase tracking-widest font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Marques & Partenaires de confiance
        </motion.p>
      </div>

      {/* Infinite seamless marquee via CSS */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-muted/40 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-muted/40 to-transparent z-10 pointer-events-none" />

        <div className="marquee-track">
          <div className="marquee-content">
            {brands.map((brand, i) => (
              <BrandCard key={`a-${i}`} brand={brand} />
            ))}
            {/* duplicate for seamless loop */}
            {brands.map((brand, i) => (
              <BrandCard key={`b-${i}`} brand={brand} />
            ))}
          </div>
        </div>
>>>>>>> 9fdad5d (integration de l'onglet formation)
      </div>
    </section>
  );
};

export default Partners;
