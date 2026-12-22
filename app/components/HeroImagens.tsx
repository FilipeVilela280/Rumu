"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Imagens e vídeos que passam no topo da página inicial, por esta ordem.
// Para trocar, acrescentar ou tirar: edite esta lista (os ficheiros estão em public/inicio).
// Num vídeo, junte também a "capa" (primeira imagem do vídeo).
// "foco" (opcional) diz que parte se vê no telemóvel, onde os lados são cortados.
type Item = { src: string; alt: string; capa?: string; foco?: string };

const ITENS: Item[] = [
  { src: "/inicio/video-fachada.mp4", capa: "/inicio/video-fachada-capa.jpg", foco: "55% 50%", alt: "Vídeo 3D: fachada de esquina com azulejo verde, vista entre a folhagem" },
  { src: "/inicio/edificio-verde.jpg", alt: "Render 3D de exterior: edifício residencial verde com cobertura curva" },
  { src: "/inicio/video-cobertura.mp4", capa: "/inicio/video-cobertura-capa.jpg", foco: "62% 50%", alt: "Vídeo 3D: cobertura com piscina e zona lounge" },
  { src: "/inicio/sala-t4.jpg", alt: "Render 3D de interior: sala de estar, T4" },
  { src: "/inicio/moradia-dourada.jpg", alt: "Render 3D de exterior: moradia contemporânea com revestimento dourado" },
  { src: "/inicio/video-dia-noite.mp4", capa: "/inicio/video-dia-noite-capa.jpg", foco: "50% 50%", alt: "Vídeo 3D: sala de estar a passar do dia para a noite" },
  { src: "/inicio/casas-montanha.jpg", alt: "Render 3D de exterior: casas de montanha com cobertura inclinada" },
  { src: "/inicio/video-rua.mp4", capa: "/inicio/video-rua-capa.jpg", foco: "45% 50%", alt: "Vídeo 3D: edifício de esquina com azulejo verde" },
  { src: "/inicio/sala-sofa-claro.jpg", alt: "Render 3D de interior: sala de estar com sofá claro" },
];

// Tempo que cada imagem fica no ecrã, em milissegundos. Os vídeos ficam até acabarem.
const TEMPO = 5000;

const eVideo = (item: Item) => item.src.endsWith(".mp4");
const menosMovimento = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Video({ item, ativo, aoAcabar }: { item: Item; ativo: boolean; aoAcabar: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !ativo || menosMovimento()) return;
    video.muted = true;
    video.currentTime = 0;
    video.play().catch(() => {}); // se o browser não deixar tocar, fica a capa
  }, [ativo]);

  return (
    <video
      ref={ref}
      src={item.src}
      poster={item.capa}
      muted
      playsInline
      preload="auto"
      aria-label={item.alt}
      aria-hidden={!ativo}
      // Começa a passar um pouco antes do fim, para o vídeo não parar durante a transição.
      onTimeUpdate={(e) => {
        const v = e.currentTarget;
        if (ativo && v.duration - v.currentTime < 0.8) aoAcabar();
      }}
      style={{ objectPosition: item.foco }}
      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${ativo ? "opacity-100" : "opacity-0"}`}
    />
  );
}

export default function HeroImagens() {
  const [atual, setAtual] = useState(0);
  // Só carrega cada imagem ou vídeo quando está quase a aparecer.
  const [carregados, setCarregados] = useState<number[]>([0]);
  const seguinte = (atual + 1) % ITENS.length;

  useEffect(() => {
    setCarregados((c) => Array.from(new Set([...c, atual, seguinte])));

    // Quem pediu menos movimento no sistema troca só pelos botões.
    if (menosMovimento()) return;
    // Num vídeo, este tempo maior só serve se ele não conseguir tocar.
    const timer = setTimeout(() => setAtual(seguinte), eVideo(ITENS[atual]) ? TEMPO * 2 : TEMPO);
    return () => clearTimeout(timer);
  }, [atual, seguinte]);

  return (
    <section className="relative w-full h-svh min-h-[560px] overflow-hidden bg-[#1b1a17] flex items-end">
      {ITENS.map((item, i) => {
        if (!carregados.includes(i)) return null;
        if (eVideo(item)) {
          return <Video key={item.src} item={item} ativo={i === atual} aoAcabar={() => setAtual(seguinte)} />;
        }
        return (
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            fill
            sizes="100vw"
            preload={i === 0}
            loading={i === 0 ? undefined : "eager"}
            aria-hidden={i !== atual}
            style={{ objectPosition: item.foco }}
            className={`object-cover transition-opacity duration-1000 ease-in-out ${i === atual ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}

      {/* Escurece em cima e em baixo para o menu e o texto se lerem bem */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/50 via-transparent via-30% to-transparent" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-black/40 via-35% to-transparent to-70%" />

      <div className="relative w-full px-6 md:px-14 pb-8 md:pb-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-white leading-[1.05]">
              Visualização 3D de arquitetura
            </h1>
            <p className="mt-4 text-base md:text-lg text-white/85 leading-relaxed">
              Renders de exteriores e interiores, vídeos promocionais, plantas humanizadas, tours 360° e websites.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contact" className="rounded-full bg-[#d3b890] text-[#1b1a17] px-7 py-3 text-sm font-medium hover:bg-[#e0c9a6] transition-colors">
              Pedir proposta
            </Link>
            <a href="https://wa.me/351910891529" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/60 px-7 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors">
              WhatsApp
            </a>
            <a href="tel:+351910891529" className="px-2 py-3 text-sm font-medium text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">
              +351 910 891 529
            </a>
          </div>
        </div>

        {/* Traços: mostram onde vai e permitem escolher outra imagem ou vídeo */}
        <div className="mt-6 flex gap-2">
          {ITENS.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setAtual(i)}
              aria-label={`Ver ${eVideo(item) ? "vídeo" : "imagem"} ${i + 1} de ${ITENS.length}`}
              aria-current={i === atual}
              className="py-3 cursor-pointer"
            >
              <span className={`block h-[2px] w-8 transition-colors duration-500 ${i === atual ? "bg-white" : "bg-white/35"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
