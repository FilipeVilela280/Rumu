import { Metadata } from "next";
import ServicosContent from "./ServicosContent";

export const metadata: Metadata = {
  title: "Serviços de visualização 3D | Rumu Studio",
  description:
    "Renders de exteriores e interiores, fotomontagens, plantas humanizadas, tours 360°, vídeos promocionais e websites para arquitetos e promotores. Proposta em 24 a 48 horas.",
  alternates: { canonical: "/servicos" },
};

export default function Page() {
  return <ServicosContent />;
}
