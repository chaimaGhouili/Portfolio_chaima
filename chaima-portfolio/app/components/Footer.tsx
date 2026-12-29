import Link from "next/link";
import { Cpu, Download, Heart, Mail, MapPin } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "./BrandIcons";
import { profile } from "../data/projects";

const nav = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#a-propos", label: "À propos" },
  { href: "/#experiences", label: "Expériences" },
  { href: "/#projets", label: "Projets" },
  { href: "/#competences", label: "Compétences" },
  { href: "/#formation", label: "Formation" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[#DDD5EC] bg-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D0C2EC] to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B6BD6] to-[#3E639F] text-white shadow-sm">
                <Cpu size={22} />
              </span>
              <div>
                <p className="font-display text-xl font-semibold text-[#262235]">{profile.name}</p>
                <p className="text-sm text-[#6F6A82]">Ingénieure en Systèmes Embarqués &amp; IoT</p>
              </div>
            </div>
            <p className="mt-5 max-w-md leading-7 text-[#6F6A82]">
              Passionnée par la création de systèmes intelligents qui relient l&apos;électronique, l&apos;IA embarquée et les applications utiles au quotidien.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD0F2] bg-[#F6F4FA] text-[#3E639F] transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F1ECF9] hover:text-[#7558C9]">
                <LinkedInIcon size={18} />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD0F2] bg-[#F6F4FA] text-[#3E639F] transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F1ECF9] hover:text-[#7558C9]">
                <GitHubIcon size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="E-mail" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCD0F2] bg-[#F6F4FA] text-[#3E639F] transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F1ECF9] hover:text-[#7558C9]">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#262235]">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-[#6F6A82] transition-colors hover:text-[#8B6BD6]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#262235]">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-[#6F6A82]">
              <li><a href={`mailto:${profile.email}`} className="hover:text-[#8B6BD6] break-words">{profile.email}</a></li>
              <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6BD6]" aria-hidden="true" /><span className="leading-6">Ben Arous, Boumhal, Tunisie</span></li>
            </ul>
            <a
              href={profile.cvPath}
              download
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F1ECF9] px-5 py-2.5 text-sm font-semibold text-[#6A55B0] transition-all hover:bg-[#EBE3FF] hover:text-[#5C4A9A]"
            >
              <Download size={16} />
              Télécharger mon CV
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E8E1F0] pt-8 text-sm text-[#6F6A82] sm:flex-row">
          <p>© 2026 {profile.name}. Tous droits réservés.</p>
          <p className="flex items-center gap-1.5">
            Conçu avec <Heart size={14} className="text-[#8B6BD6]" fill="#8B6BD6" /> et passion pour l&apos;embarqué.
          </p>
        </div>
      </div>
    </footer>
  );
}
