"use client";
import { useEffect, useRef, useState } from "react";

const cenas = [
  { id: "p2-sala", nome: "Sala" },
  { id: "p2-cozinha", nome: "Cozinha" },
  { id: "p2-jantar-ilha", nome: "Jantar" },
  { id: "p2-quarto", nome: "Quarto" },
  { id: "p1-quarto-1", nome: "Quarto 2" },
  { id: "p1-casa-de-banho-suite", nome: "Casa de banho" },
  { id: "p1-corredor-escada", nome: "Escada" },
  { id: "terraco-1", nome: "Terraço" },
  { id: "terraco-2", nome: "Terraço 2" },
];

declare global {
  interface Window {
    pannellum?: any;
  }
}

function carregarScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.pannellum) return resolve();
    const existente = document.querySelector('script[data-pannellum]') as HTMLScriptElement | null;
    if (existente) {
      existente.addEventListener("load", () => resolve());
      return;
    }
    const s = document.createElement("script");
    s.src = "/vendor/pannellum.js";
    s.async = true;
    s.dataset.pannellum = "1";
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("pannellum"));
    document.head.appendChild(s);
  });
}

// Tour 360° de exemplo: roda-se com o rato ou com o dedo.
export default function Tour360({ grande = false, ecra = false }: { grande?: boolean; ecra?: boolean }) {
  const caixa = useRef<HTMLDivElement>(null);
  const viewer = useRef<any>(null);
  const [ativa, setAtiva] = useState(cenas[0].id);
  const [erro, setErro] = useState(false);

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    let cancelado = false;
    // Só carrega quando o utilizador chega a esta zona da página.
    const obs = new IntersectionObserver(
      async ([entrada]) => {
        if (!entrada.isIntersecting || viewer.current) return;
        obs.disconnect();
        try {
          await carregarScript();
          if (cancelado || !caixa.current || viewer.current) return;
          const scenes: Record<string, unknown> = {};
          cenas.forEach((c) => {
            scenes[c.id] = { type: "equirectangular", panorama: `/tour360/${c.id}.jpg` };
          });
          viewer.current = window.pannellum.viewer(caixa.current, {
            default: { firstScene: cenas[0].id, sceneFadeDuration: 700, autoLoad: true, compass: false, autoRotate: grande || ecra ? -3 : 0 },
            scenes,
            showControls: true,
            mouseZoom: false,
            hfov: 100,
          });
          viewer.current.on("scenechange", (id: string) => setAtiva(id));
        } catch {
          setErro(true);
        }
      },
      { rootMargin: "300px" }
    );
    obs.observe(el);
    return () => {
      cancelado = true;
      obs.disconnect();
      try { viewer.current?.destroy(); } catch {}
      viewer.current = null;
    };
  }, []);

  const sobre = grande || ecra;
  const chips = (
    <div className={sobre ? "absolute bottom-3 left-3 right-3 z-10 flex flex-wrap gap-1.5" : "mt-2 flex flex-wrap gap-1.5"}>
      {cenas.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => { setAtiva(c.id); viewer.current?.loadScene(c.id); }}
          className={`rounded-full px-3 py-1.5 text-xs md:text-sm font-medium transition-colors ${
            sobre
              ? ativa === c.id ? "bg-white text-[#1b1a17]" : "bg-black/45 text-white backdrop-blur hover:bg-black/65"
              : ativa === c.id ? "bg-[#1b1a17] text-[#efe9d8]" : "border border-black/25 text-black hover:bg-black/5"
          }`}
        >
          {c.nome}
        </button>
      ))}
    </div>
  );

  return (
    <div className={ecra ? "h-full" : undefined}>
      <link rel="stylesheet" href="/vendor/pannellum.css" />
      <div className={`relative w-full bg-black/10 overflow-hidden ${ecra ? "h-full" : grande ? "rounded-sm aspect-[4/3] md:aspect-[21/9]" : "rounded-sm aspect-[4/3]"}`}>
        <div ref={caixa} className="absolute inset-0" aria-label="Tour virtual 360° de um apartamento">
          {erro && <p className="p-6 text-sm text-black/70">Não foi possível carregar o tour.</p>}
        </div>
        {sobre && (
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex items-center gap-2 rounded-full bg-black/45 px-4 py-2 text-xs md:text-sm font-medium text-white backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            360° · arraste para explorar
          </div>
        )}
        {sobre && chips}
      </div>
      {!sobre && chips}
    </div>
  );
}
