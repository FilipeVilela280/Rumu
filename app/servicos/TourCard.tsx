"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import TourPro from "./tour/TourPro";

// Cartão do tour 360°: mostra uma capa e, ao clicar, abre o tour em ecrã inteiro.
export default function TourCard() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aberto]);

  return (
    <>
      <button type="button" onClick={() => setAberto(true)} className="group block w-full text-left">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-black/10">
          <Image quality={90} src="/tour360/p2-sala.jpg" alt="Capa do tour virtual 360° de um apartamento" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-[35%_50%] transition-transform duration-700 group-hover:scale-[1.05]" />
          <span className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/5" />
          <span className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            360°
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#1b1a17]">Entrar no tour</span>
        </div>
      </button>

      {aberto && (
        <div className="fixed inset-0 z-[200] bg-black" role="dialog" aria-modal="true" aria-label="Tour virtual 360°">
          <TourPro onClose={() => setAberto(false)} />
        </div>
      )}
    </>
  );
}
