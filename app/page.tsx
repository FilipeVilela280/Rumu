import HomeContent from "./HomeContent"; 
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rumu Studio | Renders 3D e Visualização Arquitetónica",
  description: "Renders 3D de exteriores e interiores, vídeos promocionais, plantas humanizadas, tours 360° e websites para arquitetos e promotores. Proposta em 24 a 48 horas.",
  alternates: { canonical: "/" },
  
  // ADICIONA AS PALAVRAS-CHAVE AQUI:
  keywords: [
    "Rumu Studio",
    "Rumu",
    "Portugal",
    "3D Rendering Portugal",
    "Visualização Arquitetónica",
    "Design de Interiores 3D",
    "Renders Realistas",
    "Arquitetura 3D",
    "Modelação 3D",
    "CGI Architecture",
    "Renderização Externa",
    "Renderização Interna",
    "Estúdio de 3D",
    "Rumu Studio",
  "3D Architectural Visualization",
  "High-end 3D Rendering",
  "Photorealistic Renders",
  "Architectural CGI",
  "Interior Design Rendering",
  "Exterior 3D Visualization",
  "3D Interior Design",
  "3D Modeling Services",
  "Real Estate Rendering",
  "CGI Studio",
  "Digital Architecture",
  "3D Artist Portugal"
  ],

  openGraph: {
    title: "Rumu Studio | Visualização 3D de Arquitetura",
    description: "Veja os nossos projetos de renders 3D, vídeos e tours 360°.",
    locale: "pt_PT",
     images: [
    {
      url: "/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Rumu Studio 3D Visualization"
    }
  ],
  type: "website",
  },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Rumu Studio",
  url: "https://www.rumustudio.pt",
  logo: "https://www.rumustudio.pt/LOGO_PNG_BRANCO.png",
  image: "https://www.rumustudio.pt/og-image.jpg",
  description: "Estúdio de visualização 3D de arquitetura: renders de exteriores e interiores, vídeos, plantas humanizadas, tours 360° e websites.",
  email: "geral@rumustudio.pt",
  telephone: "+351910891529",
  address: { "@type": "PostalAddress", addressLocality: "Vizela", addressCountry: "PT" },
  areaServed: ["PT", "Worldwide"],
  sameAs: [
    "https://www.instagram.com/rumu.studios/",
    "https://www.linkedin.com/company/110907501/",
    "https://www.youtube.com/channel/UCHoKpJq_jZLIH8EpNBs0rpg",
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <HomeContent />
    </>
  );
}