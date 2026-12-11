import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Endereços da versão intermédia voltam às páginas do site.
  async redirects() {
    return [
      { source: "/contacto", destination: "/contact", permanent: false },
      { source: "/sobre", destination: "/about", permanent: false },
      { source: "/portfolio", destination: "/", permanent: false },
      { source: "/projetos", destination: "/", permanent: false },
      { source: "/projetos/:slug", destination: "/", permanent: false },
      { source: "/servicos/:slug", destination: "/servicos", permanent: false },
    ];
  },
};

export default nextConfig;
