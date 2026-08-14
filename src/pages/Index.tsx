import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
<<<<<<< HEAD
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Partners from "@/components/Partners";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
=======
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Contact from "@/components/Contact";
>>>>>>> 9fdad5d (integration de l'onglet formation)
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
<<<<<<< HEAD
      <Services />
      <Stats />
      <Partners />
      <Testimonials />
      <About />
=======
      <Partners />
      <Services />
      <About />
      <Testimonials />
      <CTABanner />
      <Contact />
>>>>>>> 9fdad5d (integration de l'onglet formation)
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
