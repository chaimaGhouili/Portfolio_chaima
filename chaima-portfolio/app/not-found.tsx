import Link from "next/link";
import { ArrowLeft, FolderSearch } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-1 items-center justify-center bg-[#F6F4FA] px-5 py-24">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F1ECF9] text-[#8B6BD6]">
          <FolderSearch size={32} />
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Page introuvable</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#262235]">Oups, cette page n&apos;existe pas</h1>
        <p className="mt-4 leading-7 text-[#6F6A82]">
          Le lien que vous avez suivi est peut-être incorrect ou la page a été déplacée.
        </p>
        <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#8B6BD6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(150,115,230,0.25)] transition-all hover:bg-[#7558C9]">
          <ArrowLeft size={16} />
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
