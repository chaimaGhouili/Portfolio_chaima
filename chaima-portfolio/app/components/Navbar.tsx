"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Cpu } from "lucide-react";

const links = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#a-propos", label: "À propos" },
  { href: "/#experiences", label: "Expériences" },
  { href: "/#projets", label: "Projets" },
  { href: "/#competences", label: "Compétences" },
  { href: "/#formation", label: "Formation" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-[0_4px_20px_rgba(54,72,107,0.08)] border-b border-[#DCD3EE]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Navigation principale">
        <Link href="/#accueil" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B6BD6] to-[#3E639F] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Cpu size={20} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight text-[#262235]">Chaima Ghouili</span>
            <span className="block text-[11px] font-medium tracking-wide text-[#6F6A82]">Embarqué &amp; IoT</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-[#5A566B] transition-colors hover:bg-[#EFE9FA] hover:text-[#3E639F]"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="/CV/Chaima-Ghouili-CV.pdf"
            download
            className="ml-3 inline-flex items-center rounded-full bg-[#3E639F] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#34588f] hover:shadow-md"
          >
            Télécharger le CV
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDD4EF] bg-white/90 text-[#3E639F] lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div id="menu-mobile" className="border-t border-[#DDD4EF] bg-[#FBF9FF]/96 px-5 py-4 backdrop-blur lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#262235] hover:bg-[#F1ECF9]"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="/CV/Chaima-Ghouili-CV.pdf"
              download
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#3E639F] px-5 py-3 text-sm font-semibold text-white"
            >
              Télécharger le CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
