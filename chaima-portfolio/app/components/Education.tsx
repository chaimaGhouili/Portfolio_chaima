import { Award, BadgeCheck, GraduationCap, Languages, Trophy, Users } from "lucide-react";

const certifications = [
  {
    icon: BadgeCheck,
    title: "Generative AI with Diffusion Models",
    org: "NVIDIA",
    year: "2025",
    url: "https://www.linkedin.com/in/chaima-ghouili-98b54527a/details/certifications/",
  },
  {
    icon: Award,
    title: "Scrum Fundamentals Certified",
    org: "Certification",
    year: "2024",
    url: "https://www.linkedin.com/in/chaima-ghouili-98b54527a/details/certifications/",
  },
];

const activities = [
  { icon: Trophy, text: "Sélection parmi les 10 meilleurs projets tunisiens au concours « Mon idée, mon entreprise » (2025)." },
  { icon: Users, text: "Participation à GOD 4.0 (2025)." },
  { icon: Users, text: "Participation à IEEEXtreme (2025)." },
  { icon: Award, text: "Participation à Cisolution.2 – Hackathon AI (2024)." },
];

const languages = [
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Professionnel" },
  { name: "Arabe", level: "Langue maternelle" },
];

export function Education() {
  return (
    <section id="formation" className="section-anchor relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Parcours &amp; distinctions</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#262235] sm:text-5xl">
            Formation, certifications <span className="text-[#3E639F]">&amp; engagement</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Education */}
          <div className="rounded-3xl border border-[#DDD5EC] bg-white p-8 shadow-[0_8px_24px_rgba(66,103,168,0.05)]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F0EAF9] to-[#EAF3FF] text-[#7558C9] ring-1 ring-[#E8E1F7]">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-semibold text-[#262235]">Parcours académique</h3>
            </div>

            <div className="mt-8 relative pl-8">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[#8B6BD6] to-[#D7E6F7]" aria-hidden="true" />
              <div className="absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-4 border-white bg-[#8B6BD6] shadow-sm" aria-hidden="true" />
              <span className="inline-flex rounded-full bg-[#F1ECF9] px-3 py-1 text-xs font-semibold text-[#7558C9]">2021 – 2026</span>
              <h4 className="mt-3 text-xl font-semibold leading-snug text-[#262235]">
                Diplôme d&apos;ingénieur en Systèmes Embarqués &amp; IoT
              </h4>
              <p className="mt-2 leading-7 text-[#5E5A70]">
                Institut Supérieur d&apos;Informatique et de Multimédia de Gabès — Tunisie.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Systèmes embarqués", "IoT", "IA embarquée", "Temps réel"].map((t) => (
                  <span key={t} className="inline-flex rounded-full border border-[#E0D7ED] bg-[#F6F4FA] px-3 py-1 text-xs font-medium text-[#5E5A70]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t border-[#E8E1F0] pt-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1ECF9] text-[#7558C9]">
                  <Languages size={20} />
                </div>
                <h4 className="text-lg font-semibold text-[#262235]">Langues</h4>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {languages.map((l) => (
                  <div key={l.name} className="rounded-2xl bg-[#F6F4FA] border border-[#E8E1F0] px-4 py-4 text-center">
                    <p className="font-semibold text-[#262235]">{l.name}</p>
                    <p className="mt-1 text-sm text-[#6F6A82]">{l.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications & activities */}
          <div className="space-y-8">
            <div className="rounded-3xl border border-[#DDD5EC] bg-white p-8 shadow-[0_8px_24px_rgba(66,103,168,0.05)]">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EDF4FF] to-[#E8E1F6] text-[#3E639F] ring-1 ring-[#D9E4F2]">
                  <BadgeCheck size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-[#262235]">Certifications</h3>
              </div>
              <div className="mt-6 space-y-4">
                {certifications.map((c) => {
                  const Icon = c.icon;
                  return (
                    <a
                      key={c.title}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-4 rounded-2xl border border-[#E8E1F0] bg-[#F6F4FA] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#CDBBEF] hover:bg-[#F6F2FC] hover:shadow-[0_8px_20px_rgba(54,72,107,0.08)]"
                      aria-label={`Voir la certification ${c.title} sur LinkedIn`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#8B6BD6] shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <Icon size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold leading-snug text-[#262235] transition-colors group-hover:text-[#3E639F]">{c.title}</p>
                        <p className="mt-1 text-sm text-[#6F6A82]">{c.org}</p>
                        <p className="mt-2 text-xs font-medium text-[#8B6BD6] opacity-0 transition-opacity duration-300 group-hover:opacity-100">Voir sur LinkedIn →</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#F0EAF9] px-3 py-1 text-xs font-semibold text-[#7558C9]">{c.year}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-[#DDD5EC] bg-white p-8 shadow-[0_8px_24px_rgba(66,103,168,0.05)]">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F1ECF9] to-[#EDF4FF] text-[#7558C9] ring-1 ring-[#E8E1F7]">
                  <Trophy size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-[#262235]">Activités &amp; distinctions</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {activities.map((a) => {
                  const Icon = a.icon;
                  return (
                    <li key={a.text} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1ECF9] text-[#8B6BD6]">
                        <Icon size={16} />
                      </span>
                      <span className="leading-7 text-[#5E5A70]">{a.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
