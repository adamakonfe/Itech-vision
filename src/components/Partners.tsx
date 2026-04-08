import { motion } from "framer-motion";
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
      </div>
    </section>
  );
};

export default Partners;
