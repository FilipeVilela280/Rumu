// app/contact/page.tsx
import ContactContent from "./ContactContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pedir proposta | Contacto | Rumu Studio",
  description: "Peça a sua proposta de renders 3D, vídeos, plantas humanizadas ou tours 360°. Resposta em 24 a 48 horas. Telefone +351 910 891 529.",
  alternates: { canonical: "/contact" },
  keywords: ["Contact Rumu Studio", "3D Rendering Quote", "Hire 3D Artist", "Architectural Visualization Contact"],
};

export default function Page() {
  return <ContactContent />;
}