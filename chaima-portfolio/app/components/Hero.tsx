import Image from "next/image";
import { ArrowDown, Download, MapPin, Sparkles } from "lucide-react";
import { LinkedInIcon, GitHubIcon } from "./BrandIcons";
import { profile } from "../data/projects";

export function Hero() {
  return (
    <section id="accueil" className="section-anchor relative overflow-hidden pt-28 sm:pt-32">
      {/* background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F6F4FA] via-[#F6F2FF] to-[#EAF2FA]" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#8B6BD6]/10 blur-3xl" />
        <div className="absolute top-1/2 -left-24 h-80 w-80 rounded-full bg-[#D7E6F7]/80 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#E8E1F6] blur-2xl" />
        <div className="absolute inset-0 bg-grid opacity-60" />
        {/* circuit decor */}
        <svg className="absolute right-[6%] top-24 hidden w-[420px] text-[#8B6BD6]/35 lg:block" viewBox="0 0 420 420" fill="none" aria-hidden="true">
          <path className="circuit-line" d="M20 60h120l30 30h90v70l40 40h90" stroke="currentColor" strokeWidth="1.5" />
          <path className="circuit-line" d="M60 340h100l40-40h70V200l30-30h80" stroke="#3E639F" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="20" cy="60" r="4" fill="#8B6BD6" /><circle cx="260" cy="90" r="4" fill="#8B6BD6" />
          <circle cx="390" cy="200" r="4" fill="#3E639F" /><circle cx="60" cy="340" r="4" fill="#3E639F" />
          <circle cx="270" cy="300" r="4" fill="#8B6BD6" /><circle cx="380" cy="130" r="4" fill="#3E639F" />
          <rect x="250" y="150" width="70" height="46" rx="8" stroke="#3E639F" strokeOpacity="0.35" />
          <circle cx="285" cy="173" r="10" stroke="#8B6BD6" strokeOpacity="0.5" />
          <path d="M285 163v-6m0 32v-6m-10-10h-6m32 0h-6" stroke="#8B6BD6" strokeOpacity="0.5" />
        </svg>
        <svg className="absolute left-[4%] bottom-10 hidden w-[260px] text-[#3E639F]/25 md:block" viewBox="0 0 260 200" fill="none" aria-hidden="true">
          <path className="circuit-line" d="M10 160h70l30-30h60V70l30-30h50" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="160" r="4" fill="#3E639F" /><circle cx="170" cy="130" r="4" fill="#8B6BD6" />
          <circle cx="250" cy="40" r="4" fill="#3E639F" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:pb-24">
        <div className="order-2 lg:order-1">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#DCD0F2] bg-white/80 px-4 py-2 text-sm font-medium text-[#6A55B0] shadow-sm">
            <Sparkles size={16} className="text-[#8B6BD6]" />
            <span>Portfolio professionnel</span>
          </div>

          <p className="animate-fade-up delay-100 mt-6 text-base font-semibold tracking-wide text-[#3E639F]">
            Bonjour, je suis
          </p>
          <h1 className="animate-fade-up delay-200 mt-2 font-display text-5xl font-bold leading-[1.08] tracking-tight text-[#262235] sm:text-6xl lg:text-7xl">
            {profile.name}
            <span className="mt-3 block text-3xl font-semibold leading-snug text-[#3E639F] sm:text-4xl lg:text-[2.6rem]">
              {profile.title}
            </span>
          </h1>

          <p className="animate-fade-up delay-300 mt-6 max-w-xl text-lg leading-8 text-[#5E5A70]">
            {profile.subtitle}
          </p>

          <div className="animate-fade-up delay-400 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#experiences"
              className="group inline-flex items-center gap-2 rounded-full bg-[#8B6BD6] px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_24px_rgba(150,115,230,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#7558C9] hover:shadow-[0_14px_30px_rgba(150,115,230,0.34)]"
            >
              Découvrir mes expériences
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#C7D8EC] bg-white px-7 py-3.5 text-base font-semibold text-[#3E639F] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F6F2FC]"
            >
              <Download size={18} />
              Télécharger mon CV
            </a>
          </div>

          <div className="animate-fade-up delay-500 mt-8 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil LinkedIn de Chaima Ghouili"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD0F2] bg-white text-[#3E639F] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F1ECF9] hover:text-[#7558C9]"
              >
                <LinkedInIcon size={20} />
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Profil GitHub de Chaima Ghouili"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD0F2] bg-white text-[#3E639F] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F1ECF9] hover:text-[#7558C9]"
              >
                <GitHubIcon size={20} />
              </a>
            </div>
            <span className="hidden h-6 w-px bg-[#D4C9E8] sm:block" aria-hidden="true" />
            <p className="flex items-center gap-2 text-sm text-[#6F6A82]">
              <MapPin size={16} className="text-[#8B6BD6]" />
              Ben Arous, Boumhal, Tunisie
            </p>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative animate-fade-up delay-200">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#E8E1F6] via-[#F4F0FF] to-[#D7E6F7] blur-1xl" />
            <div className="absolute -top-4 -right-4 h-28 w-28 rounded-full border border-[#D0C2EC] bg-white/60 animate-float" />
            <div className="absolute -bottom-6 -left-6 h-36 w-36 rounded-full border border-[#C9D8EC] bg-white/60 animate-float-slow" />

            <div className="gradient-border relative rounded-[2.2rem] bg-white p-3 shadow-[0_20px_50px_rgba(66,103,168,0.13)]">
              <div className="relative h-[340px] w-[280px] overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-[#F0EAF9] to-[#EAF3FF] sm:h-[430px] sm:w-[360px]">
                <Image
                  src={profile.photo}
                  alt="Portrait de Chaima Ghouili"
                  fill
                  preload
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 280px, 360px"
                />
              </div>
              {/* floating badges */}
              <div className="absolute -left-5 top-10 rounded-2xl border border-[#DDD5EC] bg-white/95 px-4 py-3 shadow-[0_10px_24px_rgba(66,103,168,0.10)] backdrop-blur animate-float-slow">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8B6BD6]">Spécialité</p>
                <p className="mt-0.5 text-sm font-semibold text-[#262235]">Systèmes embarqués</p>
              </div>
              <div className="absolute -right-3 bottom-12 rounded-2xl border border-[#DDD5EC] bg-white/95 px-4 py-3 shadow-[0_10px_24px_rgba(66,103,168,0.10)] backdrop-blur animate-float">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#3E639F]">Focus</p>
                <p className="mt-0.5 text-sm font-semibold text-[#262235]">IoT &amp; IA embarquée</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl justify-center px-5 pb-6 lg:px-8">
        <a href="#a-propos" className="flex flex-col items-center gap-2 text-sm font-medium text-[#6F6A82] transition-colors hover:text-[#8B6BD6]" aria-label="Défiler vers la section À propos">
          <span>Découvrir mon profil</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4C9E8] bg-white animate-bounce">
            <ArrowDown size={16} />
          </span>
        </a>
      </div>
    </section>
  );
}
