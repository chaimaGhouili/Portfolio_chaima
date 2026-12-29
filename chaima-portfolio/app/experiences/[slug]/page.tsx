import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Briefcase, Calendar, CheckCircle2, Cpu, FileText, MapPin } from "lucide-react";
import { GitHubIcon } from "../../components/BrandIcons";
import { experiences, getExperienceBySlug, profile } from "../../data/projects";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) return { title: "Expérience introuvable | Chaima Ghouili" };
  return {
    title: `${exp.role} – ${exp.company} | Chaima Ghouili`,
    description: exp.description,
    alternates: { canonical: `/experiences/${exp.slug}` },
  };
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) notFound();

  const index = experiences.findIndex((e) => e.slug === exp.slug);
  const prev = index > 0 ? experiences[index - 1] : null;
  const next = index < experiences.length - 1 ? experiences[index + 1] : null;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6F4FA] pt-24 sm:pt-28 page-enter">
        <section className="relative overflow-hidden border-b border-[#DDD5EC] bg-gradient-to-br from-[#F6F4FA] via-[#F1ECF8] to-[#EAF2FA]">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
          <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#8B6BD6]/10 blur-3xl" />
          <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
            <Link href="/#experiences" className="inline-flex items-center gap-2 rounded-full border border-[#D8CCEA] bg-white/85 px-4 py-2 text-sm font-medium text-[#3E639F] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#7558C9]">
              <ArrowLeft size={16} />
              Retour aux expériences
            </Link>

            <div className="mt-8 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Détail de l&apos;expérience</p>
              <div className="mt-4 flex items-start gap-4">
                <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#7558C9] shadow-sm ring-1 ring-[#E4DCEF]">
                  <Briefcase size={22} />
                </div>
                <div>
                  <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-[#262235] sm:text-5xl">
                    {exp.role}
                  </h1>
                  <p className="mt-2 text-xl font-medium text-[#3E639F]">{exp.company}</p>
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5E5A70]">{exp.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#DDD2EE] bg-white/90 px-4 py-2 text-sm font-medium text-[#5E5A70] shadow-sm">
                  <Calendar size={15} className="text-[#8B6BD6]" />
                  Période : {exp.period}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D7E3F3] bg-white/90 px-4 py-2 text-sm font-medium text-[#5E5A70] shadow-sm">
                  <MapPin size={15} className="text-[#3E639F]" />
                  {exp.location}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={exp.github ?? profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4C9EA] bg-white px-6 py-3 text-sm font-semibold text-[#3E639F] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F6F2FC] hover:text-[#7558C9]"
                >
                  <GitHubIcon size={18} />
                  Voir plus de détails sur GitHub
                </a>
                {exp.document && (
                  <a
                    href={exp.document}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#8B6BD6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(139,107,214,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#7558C9]"
                  >
                    <FileText size={18} />
                    Voir le document
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2ECFA] text-[#7558C9]"><CheckCircle2 size={22} /></span>
                  <h2 className="text-2xl font-semibold text-[#262235]">Missions &amp; responsabilités</h2>
                </div>
                <p className="mt-4 leading-7 text-[#6F6A82]">
                  Voici les principales tâches réalisées au cours de cette expérience, telles que présentées dans mon parcours.
                </p>
                <ul className="mt-6 space-y-4">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0EAFA] text-[#8B6BD6]">
                        <CheckCircle2 size={15} />
                      </span>
                      <span className="leading-7 text-[#5E5A70]">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#3E639F]"><Briefcase size={22} /></span>
                  <h2 className="text-2xl font-semibold text-[#262235]">Contexte &amp; résultats</h2>
                </div>
                <div className="mt-5 rounded-2xl border border-[#E6DFEF] bg-[#FAF8FD] p-5">
                  <p className="text-sm font-semibold text-[#262235]">Contexte</p>
                  <p className="mt-2 leading-7 text-[#5E5A70]">{exp.description}</p>
                </div>
                <p className="mt-5 leading-7 text-[#6F6A82]">
                  Cette expérience a permis de mettre en pratique mes compétences techniques dans un contexte concret, avec des réalisations alignées sur les missions décrites ci-dessus.
                </p>
              </div>

              <div className="rounded-3xl border border-[#DCD3EE] bg-[#FAF8FD] p-7 sm:p-8">
                <h2 className="text-lg font-semibold text-[#262235]">Images ou captures</h2>
                <p className="mt-3 leading-7 text-[#6F6A82]">
                  Aucune image spécifique n&apos;est ajoutée pour cette expérience pour le moment. Des photos ou captures pourront être ajoutées ici ultérieurement.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2ECFA] text-[#7558C9]"><Cpu size={20} /></span>
                  <h3 className="text-lg font-semibold text-[#262235]">Technologies &amp; outils</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((t) => (
                    <span key={t} className="inline-flex items-center rounded-full bg-[#F2ECFA] px-3 py-1.5 text-xs font-semibold text-[#6A55B0]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#D9CFF0] bg-gradient-to-br from-[#F3EFFA] to-[#EDF3FA] p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#8B6BD6]">Envie d&apos;en savoir plus ?</p>
                <h3 className="mt-3 text-xl font-semibold text-[#262235]">Échangeons sur mon parcours</h3>
                <p className="mt-2 leading-7 text-[#6F6A82]">Je serais ravie de détailler cette expérience et mes contributions.</p>
                <Link href="/#contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#3E639F] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#34588f]">
                  Me contacter
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#DDD5EC] bg-white/70 py-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 sm:flex-row lg:px-8">
            {prev ? (
              <Link href={`/experiences/${prev.slug}`} className="group flex items-center gap-3 rounded-2xl border border-[#DDD5EC] bg-[#FAF8FD] px-5 py-4 transition-all hover:border-[#CCBCEF] hover:bg-[#F3EFFA]">
                <ArrowLeft size={18} className="text-[#8B6BD6] transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block text-xs font-medium text-[#6F6A82]">Expérience précédente</span>
                  <span className="block text-sm font-semibold text-[#262235]">{prev.company}</span>
                </span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/experiences/${next.slug}`} className="group flex items-center justify-end gap-3 rounded-2xl border border-[#DDD5EC] bg-[#FAF8FD] px-5 py-4 text-right transition-all hover:border-[#CCBCEF] hover:bg-[#F3EFFA]">
                <span>
                  <span className="block text-xs font-medium text-[#6F6A82]">Expérience suivante</span>
                  <span className="block text-sm font-semibold text-[#262235]">{next.company}</span>
                </span>
                <ArrowUpRight size={18} className="text-[#8B6BD6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ) : <span />}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
