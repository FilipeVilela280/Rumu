"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import TourCard from "./TourCard";
import Brochura from "./Brochura";

type Exemplo =
  | { tipo: "imagem"; src: string; alt: string; contain?: boolean }
  | { tipo: "video"; src: string; poster: string }
  | { tipo: "brochura" }
  | { tipo: "tour" }
  | { tipo: "site"; src: string; alt: string; href: string };

const servicos: { nome: string; texto: string; exemplo: Exemplo }[] = [
  { nome: "Renders de exteriores", texto: "A fachada no terreno real, com a luz certa.", exemplo: { tipo: "imagem", src: "/img4.jpg", alt: "Render 3D de exterior de moradia contemporânea" } },
  { nome: "Renders de interiores", texto: "Espaços mobilados, com materiais e luz realistas.", exemplo: { tipo: "imagem", src: "/img61.jpg", alt: "Render 3D de interior: sala de um T4" } },
  { nome: "Fotomontagens", texto: "O projeto integrado numa fotografia do local.", exemplo: { tipo: "imagem", src: "/exemplos/fotomontagem.jpg", alt: "Fotomontagem aérea de um edifício numa cidade" } },
  { nome: "Plantas humanizadas", texto: "Plantas 2D e 3D com mobiliário, fáceis de entender.", exemplo: { tipo: "imagem", src: "/exemplos/planta-humanizada.jpg", alt: "Planta humanizada de apartamento com piscina e terraço", contain: true } },
  { nome: "Tours 360° e visitas virtuais", texto: "Percorra o espaço antes de existir. Clique para entrar e olhar à volta.", exemplo: { tipo: "tour" } },
  { nome: "Vídeos promocionais", texto: "Animações 3D para apresentar e vender o empreendimento. Exemplo: filme do Icon Sailor.", exemplo: { tipo: "video", src: "/videos/icon-sailor.mp4", poster: "/videos/icon-sailor-poster.jpg" } },
  { nome: "Websites", texto: "Sites de empreendimento com galeria, plantas e contacto.", exemplo: { tipo: "site", src: "/exemplos/icon-sailor.jpg", alt: "Website do empreendimento Icon Sailor", href: "https://iconsailor.vercel.app/" } },
  { nome: "Brochuras", texto: "Brochuras de venda de empreendimentos, prontas para enviar ou imprimir.", exemplo: { tipo: "brochura" } },
];

function ExemploView({ e }: { e: Exemplo }) {
  if (e.tipo === "tour") return <TourCard />;
  if (e.tipo === "brochura") return <Brochura />;
  if (e.tipo === "video")
    return <video src={e.src} poster={e.poster} preload="none" playsInline controls className="w-full aspect-[4/3] object-cover rounded-sm bg-black/10" />;
  if (e.tipo === "site")
    return (
      <a href={e.href} target="_blank" rel="noopener noreferrer" className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-black/10">
          <Image quality={90} src={e.src} alt={e.alt} fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        </div>
        <span className="mt-3 inline-block text-sm font-medium text-black underline underline-offset-4 decoration-black/30 group-hover:decoration-black">Ver o site iconsailor.vercel.app</span>
      </a>
    );
  return (
    <div className={`relative aspect-[4/3] overflow-hidden rounded-sm ${e.contain ? "bg-[#efe9d8]" : "bg-black/10"}`}>
      <Image quality={90} src={e.src} alt={e.alt} fill sizes="(max-width: 768px) 100vw, 66vw" className={e.contain ? "object-contain" : "object-cover"} />
    </div>
  );
}

const nav = [
  { href: "/", label: "Projetos" },
  { href: "/servicos", label: "Serviços" },
  { href: "/about", label: "Sobre" },
  { href: "/contact", label: "Contacto" },
];

export default function ServicosContent() {
  const [open, setOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#d3b890] w-full overflow-x-hidden font-satoshi">
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-8 py-8 md:py-10 flex justify-end items-center bg-[#d3b890]/90 backdrop-blur-sm">
        <div className="hidden md:flex gap-6 px-7 py-1">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-white text-[15px] font-medium tracking-wide hover:opacity-70 transition-opacity">{n.label}</Link>
          ))}
        </div>
        <button onClick={() => setOpen(true)} aria-label="Abrir menu" className="md:hidden text-white hover:opacity-70 transition-opacity">
          <Menu size={35} strokeWidth={1.5} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-0 bg-[#d3b890] z-[110] flex flex-col p-10 md:hidden">
              <div className="flex justify-end">
                <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="text-black"><X size={40} strokeWidth={1} /></button>
              </div>
              <div className="flex flex-col gap-8 mt-20">
                {nav.map((n) => (
                  <Link key={n.href} onClick={() => setOpen(false)} href={n.href} className="text-black text-4xl font-medium tracking-tight">{n.label}</Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="fixed top-6 left-4 md:left-6 z-[105] md:px-7 pointer-events-none">
        <Link href="/"><Image src="/LOGO_PNG_BRANCO.png" alt="Rumu Studio" width={130} height={40} priority className={`object-contain pointer-events-auto transition-all duration-500 ${open ? "invert" : ""}`} /></Link>
      </div>

      <section className="px-6 md:px-14 pt-28 md:pt-32 pb-12">
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#1b1a17]">Serviços</h1>
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((sv) => (
            <section key={sv.nome} className="flex flex-col">
              <ExemploView e={sv.exemplo} />
              <h2 className="mt-4 text-xl md:text-2xl font-medium tracking-tight text-[#1b1a17]">{sv.nome}</h2>
              <p className="mt-1 text-[15px] text-black/70 leading-snug">{sv.texto}</p>
            </section>
          ))}
          <div className="flex flex-col justify-center gap-4 sm:col-span-2 lg:col-span-1">
            <p className="text-xl md:text-2xl font-medium tracking-tight text-[#1b1a17]">Diga-nos o que precisa e enviamos a proposta em 24 a 48 horas.</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/contact" className="rounded-full bg-[#1b1a17] text-[#efe9d8] px-7 py-3 text-sm font-medium hover:bg-black/80 transition-colors">Pedir proposta</Link>
              <a href="https://wa.me/351910891529" target="_blank" rel="noopener noreferrer" className="rounded-full border border-black/30 px-7 py-3 text-sm font-medium text-black hover:bg-black/5 transition-colors">WhatsApp</a>
              <a href="tel:+351910891529" className="px-2 py-3 text-sm font-medium text-black underline underline-offset-4 decoration-black/30">+351 910 891 529</a>
            </div>
            <p className="text-sm text-black/70">3 rondas de correção incluídas</p>
          </div>
        </div>
      </section>

      <footer className="bg-[#d3b890] py-8 border-t border-black/5">
        <p className="px-10 text-xs text-black/50">© 2025 Rumu Studio · Vizela, Portugal</p>
      </footer>
    </main>
  );
}
