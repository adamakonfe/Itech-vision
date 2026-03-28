import { useParams, Navigate } from "react-router-dom";
import { servicesData } from "@/data/services";
import ServicePageLayout from "@/components/ServicePageLayout";
import { useEffect } from "react";

const ServicePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = servicesData.findIndex((s) => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (index === -1) return <Navigate to="/" replace />;

  const service = servicesData[index];
  const prev = index > 0 ? servicesData[index - 1] : undefined;
  const next = index < servicesData.length - 1 ? servicesData[index + 1] : undefined;

  return <ServicePageLayout service={service} prevService={prev} nextService={next} />;
};

export default ServicePage;
