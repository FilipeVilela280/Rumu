// app/layout.tsx
import { Metadata } from "next";
import ClientLayout from "./ClientLayout";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.rumustudio.pt'),
  title: {
    default: "Rumu Studio | Visualização 3D de Arquitetura",
    template: "%s | Rumu Studio" // Isto faz com que o título do About seja "About Us | Rumu Studio"
  },
  description: "Renders 3D de exteriores e interiores, vídeos, plantas humanizadas, tours 360° e websites para arquitetos e promotores. Vizela, Portugal.",
  icons: {
    icon: "/favicon.ico", // Garante que tens este ficheiro na pasta public
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-PT" suppressHydrationWarning>
      <ClientLayout>{children}</ClientLayout>
    </html>
  );
}