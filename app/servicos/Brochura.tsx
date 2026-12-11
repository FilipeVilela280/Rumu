"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
// @ts-ignore
import Flipbook from "./Flipbook";

const TOTAL = 26;
const pagina = (n: number) => `/brochura/pagina-${String(n).padStart(2, "0")}.jpg`;

// Brochura do estúdio: capa na grelha e leitor de páginas em ecrã inteiro.
export default function Brochura() {
  const [aberta, setAberta] = useState(false);
  const [n, setN] = useState(1);

  const ant = useCallback(() => setN((v) => (v <= 1 ? TOTAL : v - 1)), []);
  const seg = useCallback(() => setN((v) => (v >= TOTAL ? 1 : v + 1)), []);

  useEffect(() => {
    if (!aberta) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberta(false);
      if (e.key === "ArrowLeft") ant();
      if (e.key === "ArrowRight") seg();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aberta, ant, seg]);

  return (
    <>
      <button type="button" onClick={() => { setN(1); setAberta(true); }} className="group block w-full text-left">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-black/10">
          <Image quality={90} src={pagina(1)} alt="Capa da brochura do Rumu Studio" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          <span className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#1b1a17]">Folhear a brochura</span>
        </div>
      </button>

      {aberta && (
        <div className="fixed inset-0 z-[200] bg-black" role="dialog" aria-modal="true" aria-label="Brochura do Rumu Studio">
          <Flipbook onClose={() => setAberta(false)} />
        </div>
      )}
    </>
  );
}
