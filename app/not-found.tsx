import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#d3b890] flex flex-col items-center justify-center gap-6 font-sans">
      <h1 className="text-4xl font-black uppercase tracking-widest text-white">Página não encontrada</h1>
      <Link href="/" className="text-sm font-black uppercase tracking-[0.3em] text-black border-b border-black">Voltar ao início</Link>
    </main>
  );
}
