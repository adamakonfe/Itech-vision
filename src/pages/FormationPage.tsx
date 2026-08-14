import { useParams, Navigate } from "react-router-dom";
import { formationsData } from "@/data/formations";
import FormationPageLayout from "@/components/FormationPageLayout";
import { useEffect } from "react";

const FormationPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const index = formationsData.findIndex((f) => f.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (index === -1) return <Navigate to="/formations" replace />;

  const formation = formationsData[index];
  const prev = index > 0 ? formationsData[index - 1] : undefined;
  const next = index < formationsData.length - 1 ? formationsData[index + 1] : undefined;

  return <FormationPageLayout formation={formation} prevFormation={prev} nextFormation={next} />;
};

export default FormationPage;
