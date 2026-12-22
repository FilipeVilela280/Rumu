"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
// @ts-ignore
import TourPro from "./tour/TourPro";
// @ts-ignore
import Flipbook from "./Flipbook";

/* ------------------------------------------------------------------ */
/* CONTEÚDO: textos e imagens de cada serviço                          */
/* ------------------------------------------------------------------ */

type Janela = "tour" | "filme" | "brochura";

type Servico = {
  nome: string;
  texto: string;
  media:
    | { tipo: "imagens"; lista: { src: string; alt: string }[] }
    | { tipo: "planta"; src: string; alt: string }
    | { tipo: "site"; src: string; alt: string }
    | { tipo: "tour"; src: string; alt: string }
    | { tipo: "video"; src: string; capa: string; alt: string }
    | { tipo: "brochura"; frente: string; tras: string; alt: string };
  // O que acontece ao carregar: abre uma janela ou leva a um endereço.
  acao: { texto: string; abre: Janela } | { texto: string; href: string };
};

const SERVICOS: Servico[] = [
  {
    nome: "Renders de exteriores",
    texto: "A fachada no terreno real, com a luz certa.",
    media: {
      tipo: "imagens",
      lista: [
        { src: "/inicio/edificio-verde.jpg", alt: "Render 3D de exterior: edifício residencial verde com cobertura curva" },
        { src: "/inicio/moradia-dourada.jpg", alt: "Render 3D de exterior: moradia com revestimento dourado" },
        { src: "/inicio/casas-montanha.jpg", alt: "Render 3D de exterior: casas de montanha" },
      ],
    },
    acao: { texto: "Ver projetos", href: "/" },
  },
  {
    nome: "Renders de interiores",
    texto: "Espaços mobilados, com materiais e luz realistas.",
    media: {
      tipo: "imagens",
      lista: [
        { src: "/inicio/sala-sofa-claro.jpg", alt: "Render 3D de interior: sala de estar com sofá claro" },
        { src: "/img61.jpg", alt: "Render 3D de interior: sala de um T4" },
        { src: "/inicio/sala-t4.jpg", alt: "Render 3D de interior: sala e cozinha de um T4" },
      ],
    },
    acao: { texto: "Ver projetos", href: "/" },
  },
  {
    nome: "Fotomontagens",
    texto: "O projeto integrado numa fotografia do local.",
    media: { tipo: "imagens", lista: [{ src: "/exemplos/fotomontagem.jpg", alt: "Fotomontagem aérea de um edifício numa cidade" }] },
    acao: { texto: "Pedir proposta", href: "/contact" },
  },
  {
    nome: "Plantas humanizadas",
    texto: "Plantas 2D e 3D com mobiliário, fáceis de entender.",
    media: { tipo: "planta", src: "/exemplos/planta-humanizada.jpg", alt: "Planta humanizada de apartamento com piscina e terraço" },
    acao: { texto: "Pedir proposta", href: "/contact" },
  },
  {
    nome: "Tours 360°",
    texto: "Percorra o espaço antes de existir. Entre e olhe à volta.",
    media: { tipo: "tour", src: "/tour360/p2-sala.jpg", alt: "Vista do tour virtual 360° de um apartamento" },
    acao: { texto: "Entrar no tour", abre: "tour" },
  },
  {
    nome: "Vídeos promocionais",
    texto: "Animações 3D para apresentar e vender o empreendimento. Exemplo: filme do Icon Sailor.",
    media: { tipo: "video", src: "/inicio/video-dia-noite.mp4", capa: "/inicio/video-dia-noite-capa.jpg", alt: "Excerto do filme Icon Sailor: sala a passar do dia para a noite" },
    acao: { texto: "Ver o filme", abre: "filme" },
  },
  {
    nome: "Websites",
    texto: "Sites de empreendimento com galeria, plantas e contacto.",
    media: { tipo: "site", src: "/exemplos/site-icon-sailor.jpg", alt: "Página inicial do website do empreendimento Icon Sailor" },
    acao: { texto: "Ver o site Icon Sailor", href: "https://iconsailor.vercel.app/" },
  },
  {
    nome: "Brochuras",
    texto: "Brochuras de venda de empreendimentos, prontas para enviar ou imprimir.",
    media: { tipo: "brochura", frente: "/brochura/pagina-01.jpg", tras: "/brochura/pagina-07.jpg", alt: "Brochura do empreendimento Icon Sailor" },
    acao: { texto: "Folhear a brochura", abre: "brochura" },
  },
];

const NAV = [
  { href: "/", label: "Projetos" },
  { href: "/servicos", label: "Serviços" },
  { href: "/about", label: "Sobre" },
  { href: "/contact", label: "Contacto" },
];

const MENU = 110; // altura da barra do menu, em píxeis
const numero = (i: number) => String(i + 1).padStart(2, "0");

/* ------------------------------------------------------------------ */
/* IMAGEM OU VÍDEO DE CADA SERVIÇO                                     */
/* ------------------------------------------------------------------ */

const TAMANHOS = "(max-width: 768px) 100vw, 60vw";
// A primeira imagem de cada serviço carrega logo (com prioridade baixa), para já lá estar quando o rato chega.
const CEDO = { loading: "eager", fetchPriority: "low" } as const;

function Imagens({ lista, ativo }: { lista: { src: string; alt: string }[]; ativo: boolean }) {
  const [n, setN] = useState(0);
  const parado = useReducedMotion();

  // As imagens só passam enquanto o serviço está aberto.
  useEffect(() => {
    if (!ativo || lista.length < 2 || parado) return;
    const t = setTimeout(() => setN((v) => (v + 1) % lista.length), 2800);
    return () => clearTimeout(t);
  }, [n, ativo, lista.length, parado]);

  return lista.map((im, i) => (
    <Image key={im.src} src={im.src} alt={im.alt} fill sizes={TAMANHOS} {...(i === 0 ? CEDO : {})} aria-hidden={i !== n}
      className={`object-cover transition-opacity duration-1000 ${i === n ? "opacity-100" : "opacity-0"}`} />
  ));
}

function VideoCurto({ src, capa, alt, ativo }: { src: string; capa: string; alt: string; ativo: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const parado = useReducedMotion();

  useEffect(() => {
    const v = ref.current;
    if (!v || parado) return;
    v.muted = true;
    if (ativo) v.play().catch(() => {});
    else v.pause();
  }, [ativo, parado]);

  return <video ref={ref} src={src} poster={capa} aria-label={alt} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" />;
}

function Media({ s, ativo }: { s: Servico; ativo: boolean }) {
  const m = s.media;
  if (m.tipo === "imagens") return <Imagens lista={m.lista} ativo={ativo} />;
  if (m.tipo === "video") return <VideoCurto src={m.src} capa={m.capa} alt={m.alt} ativo={ativo} />;
  if (m.tipo === "planta")
    return (
      <div className="absolute inset-0 bg-white">
        <Image src={m.src} alt={m.alt} fill sizes={TAMANHOS} {...CEDO} className="object-contain p-4 md:p-8" />
      </div>
    );
  if (m.tipo === "site")
    return (
      <div className="absolute inset-0 grid place-items-center bg-[#d3b890] p-6">
        <div className="w-full overflow-hidden rounded-md shadow-2xl md:w-[min(100%,calc((var(--alto)-76px)*1.58))]">
          <div className="flex gap-1.5 bg-[#efe9d8] px-3 py-2.5" aria-hidden="true">
            {[0, 1, 2].map((k) => <span key={k} className="h-2 w-2 rounded-full bg-[#1b1a17]/25" />)}
          </div>
          <div className="relative aspect-[1372/868]">
            <Image src={m.src} alt={m.alt} fill sizes={TAMANHOS} {...CEDO} className="object-cover object-top" />
          </div>
        </div>
      </div>
    );
  if (m.tipo === "tour")
    return (
      <>
        {/* A vista desliza devagar para os lados, como quem olha à volta. */}
        <Image src={m.src} alt={m.alt} fill sizes={TAMANHOS} {...CEDO} className="object-cover object-[35%_50%] motion-safe:animate-[olhar_24s_ease-in-out_infinite_alternate]" />
        <style>{`@keyframes olhar{from{object-position:15% 50%}to{object-position:75% 50%}}`}</style>
        <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium text-white">360°</span>
      </>
    );
  return (
    <div className="absolute inset-0 bg-[#12302a]" role="img" aria-label={m.alt}>
      <div className="absolute right-[6%] top-[9%] aspect-[1.41] w-[62%] shadow-2xl md:right-[11%] md:h-[70%] md:w-auto">
        <Image src={m.tras} alt="" fill sizes="40vw" {...CEDO} className="object-cover" />
      </div>
      <div className="absolute bottom-[9%] left-[7%] aspect-[1.41] w-[62%] shadow-2xl md:left-[11%] md:h-[70%] md:w-auto">
        <Image src={m.frente} alt="" fill sizes="40vw" {...CEDO} className="object-cover" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* LINHA DA LISTA: abre ao passar o rato (ou com um toque no telemóvel) */
/* ------------------------------------------------------------------ */

function Linha({ s, i, aberta, aoAbrir, abrirJanela }: { s: Servico; i: number; aberta: boolean; aoAbrir: () => void; abrirJanela: (j: Janela) => void }) {
  const linha = useRef<HTMLLIElement>(null);
  const router = useRouter();
  const externo = "href" in s.acao && s.acao.href.startsWith("http");

  const executar = () => {
    if ("abre" in s.acao) abrirJanela(s.acao.abre);
    else if (externo) window.open(s.acao.href, "_blank", "noopener,noreferrer");
    else router.push(s.acao.href);
  };

  // Com rato, a linha já está aberta: carregar no nome vai direto ao serviço.
  // Com toque, o primeiro toque abre; a imagem e o botão é que levam ao serviço.
  const carregar = (e: React.MouseEvent) => {
    const tipo = (e.nativeEvent as PointerEvent).pointerType;
    if (aberta && tipo === "mouse") return executar();
    aoAbrir();
    if (tipo === "touch")
      setTimeout(() => {
        const topo = linha.current?.getBoundingClientRect().top ?? MENU;
        if (topo < MENU) window.scrollBy({ top: topo - MENU, behavior: "smooth" });
      }, 520);
  };

  const btn = "inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#1b1a17] px-7 py-3 text-sm font-medium text-[#efe9d8] transition-colors hover:bg-black cursor-pointer";

  return (
    <li
      ref={linha}
      onPointerEnter={(e) => e.pointerType === "mouse" && aoAbrir()}
      className={`relative overflow-hidden border-b border-black/20 md:transition-[height] md:duration-500 md:ease-[cubic-bezier(.3,.7,.2,1)] ${aberta ? "md:h-[var(--alto)]" : "md:h-[var(--fechada)]"}`}
    >
      <button
        type="button"
        onClick={carregar}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && aoAbrir()}
        aria-expanded={aberta}
        className="flex min-h-[60px] w-full cursor-pointer items-center gap-5 text-left md:h-[var(--fechada)] md:min-h-0 md:gap-8"
      >
        <span className="w-6 text-sm font-medium text-black/65">{numero(i)}</span>
        <span className={`flex-1 text-2xl font-medium tracking-tight transition-[transform,opacity] duration-500 md:text-[clamp(26px,2.8vw,42px)] md:leading-none ${aberta ? "md:translate-x-2" : "md:opacity-65"}`}>{s.nome}</span>
        <Plus size={22} strokeWidth={1.4} className={`transition-transform duration-500 md:hidden ${aberta ? "rotate-45" : ""}`} />
      </button>

      <div inert={!aberta} className={`grid transition-[grid-template-rows,opacity] duration-500 md:block ${aberta ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden md:overflow-visible">
          {/* A imagem também leva ao serviço; o botão faz o mesmo para teclado e leitores de ecrã. */}
          <div onClick={executar} className="relative aspect-[4/3] cursor-pointer overflow-hidden rounded-sm bg-black/10 md:absolute md:right-0 md:top-0 md:aspect-auto md:h-[calc(var(--alto)-1px)] md:w-[56%] md:rounded-none">
            <Media s={s} ativo={aberta} />
          </div>
          <div className="pb-8 pt-5 md:absolute md:left-0 md:top-[var(--fechada)] md:flex md:h-[calc(var(--alto)-var(--fechada))] md:w-[42%] md:flex-col md:justify-between md:pb-6 md:pl-16 md:pt-2">
            <p className="max-w-sm text-base leading-relaxed text-black/70 md:text-lg">{s.texto}</p>
            <div className="mt-5">
              {"abre" in s.acao ? (
                <button type="button" onClick={executar} className={btn}>{s.acao.texto}</button>
              ) : externo ? (
                <a href={s.acao.href} target="_blank" rel="noopener noreferrer" className={btn}>{s.acao.texto} <ArrowUpRight size={16} strokeWidth={1.8} /></a>
              ) : (
                <Link href={s.acao.href} className={btn}>{s.acao.texto}</Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* PÁGINA                                                              */
/* ------------------------------------------------------------------ */

export default function ServicosContent() {
  const [menu, setMenu] = useState(false);
  const [janela, setJanela] = useState<Janela | null>(null);
  const [aberta, setAberta] = useState(0); // há sempre um serviço aberto, para a lista não saltar

  // Tour, filme e brochura abrem em ecrã inteiro; Esc fecha.
  useEffect(() => {
    if (!janela) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setJanela(null);
    document.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
    };
  }, [janela]);

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-fundo font-satoshi text-[#1b1a17]">
      <nav className="fixed top-0 left-0 z-[100] flex w-full items-center justify-end bg-fundo/95 px-6 py-8 md:px-8 md:py-10">
        <div className="hidden gap-6 px-7 py-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] font-medium tracking-wide transition-opacity hover:opacity-70">{n.label}</Link>
          ))}
        </div>
        <button type="button" onClick={() => setMenu(true)} aria-label="Abrir menu" className="transition-opacity hover:opacity-70 md:hidden">
          <Menu size={35} strokeWidth={1.5} />
        </button>
        <AnimatePresence>
          {menu && (
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-0 z-[110] flex flex-col bg-fundo p-10 md:hidden">
              <div className="flex justify-end">
                <button type="button" onClick={() => setMenu(false)} aria-label="Fechar menu"><X size={40} strokeWidth={1} /></button>
              </div>
              <div className="mt-20 flex flex-col gap-8">
                {NAV.map((n) => (
                  <Link key={n.href} onClick={() => setMenu(false)} href={n.href} className="text-4xl font-medium tracking-tight">{n.label}</Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="pointer-events-none fixed top-[30px] md:top-9 left-4 z-[105] md:left-6 md:px-7">
        <Link href="/"><Image src="/LOGO_PNG_BRANCO.png" alt="Rumu Studio" width={130} height={40} className="pointer-events-auto object-contain invert" /></Link>
      </div>

      {/* Título e lista de serviços */}
      <section className="px-6 pt-32 pb-20 md:px-14 md:pt-[118px] md:pb-24">
        <div className="flex flex-col gap-4 pb-10 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-7">
          <h1 className="text-5xl font-medium leading-[1.02] tracking-tight md:text-6xl">Serviços</h1>
          <p className="max-w-md text-base leading-relaxed text-black/70 md:leading-snug">
            Do primeiro render à brochura de venda: tudo o que precisa para mostrar um projeto antes de a obra existir.
          </p>
        </div>

        {/* --fechada: altura de uma linha fechada; --alto: altura do serviço aberto (o que sobra do ecrã, para a lista caber quase toda) */}
        <ol className="border-t border-black/20 [--fechada:clamp(48px,6.2svh,68px)] [--alto:clamp(340px,calc(100svh-225px-7*var(--fechada)),620px)]">
          {SERVICOS.map((s, i) => (
            <Linha key={s.nome} s={s} i={i} aberta={i === aberta} aoAbrir={() => setAberta(i)} abrirJanela={setJanela} />
          ))}
        </ol>
      </section>

      {/* Fecho */}
      <section className="bg-[#1b1a17] px-6 py-20 text-[#efe9d8] md:px-14 md:py-28">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            Diga-nos o que precisa e enviamos a proposta em 24 a 48 horas.
          </h2>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/contact" className="rounded-full bg-[#d3b890] px-7 py-3 text-sm font-medium text-[#1b1a17] transition-colors hover:bg-[#e0c9a6]">Pedir proposta</Link>
              <a href="https://wa.me/351910891529" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/50 px-7 py-3 text-sm font-medium transition-colors hover:bg-white/10">WhatsApp</a>
            </div>
            <a href="tel:+351910891529" className="text-sm font-medium underline decoration-white/40 underline-offset-4 hover:decoration-white">+351 910 891 529</a>
            <p className="text-sm text-[#efe9d8]/70">3 rondas de correção incluídas</p>
          </div>
        </div>
      </section>

      <footer className="bg-[#1b1a17] px-6 pb-8 text-xs text-[#efe9d8]/60 md:px-14">© 2025 Rumu Studio · Vizela, Portugal</footer>

      {janela && (
        <div className="fixed inset-0 z-[200] bg-black" role="dialog" aria-modal="true" aria-label={janela === "tour" ? "Tour virtual 360°" : janela === "filme" ? "Filme Icon Sailor" : "Brochura Icon Sailor"}>
          {janela === "tour" && <TourPro onClose={() => setJanela(null)} />}
          {janela === "brochura" && <Flipbook onClose={() => setJanela(null)} />}
          {janela === "filme" && (
            <>
              <video src="/videos/icon-sailor.mp4" poster="/videos/icon-sailor-poster.jpg" controls autoPlay playsInline className="h-full w-full object-contain" />
              <button type="button" onClick={() => setJanela(null)} aria-label="Fechar filme" className="absolute right-5 top-5 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-black/60 text-white hover:bg-black"><X size={24} strokeWidth={1.5} /></button>
            </>
          )}
        </div>
      )}
    </main>
  );
}
