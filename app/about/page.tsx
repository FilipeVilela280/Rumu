// app/about/page.tsx
import AboutContent from "./AboutContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre o estúdio | Rumu Studio",
  description: "Conheça o Rumu Studio, estúdio de visualização 3D de arquitetura e interiores em Vizela, Portugal.",
  alternates: { canonical: "/about" },
  keywords: ["About Rumu Studio", "3D Artists Portugal", "Architectural Storytelling", "CGI Professionals"],
};

export default function Page() {
  return <AboutContent />;
}