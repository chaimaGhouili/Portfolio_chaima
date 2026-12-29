import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, CheckCircle2, Cpu, Layers, Target } from "lucide-react";
import { GitHubIcon } from "../../components/BrandIcons";
import { projects, getProjectBySlug, profile } from "../../data/projects";
import { MediaGallery } from "../../components/MediaGallery";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable | Chaima Ghouili" };
  return {
    title: `${project.title} | Chaima Ghouili`,
    description: project.shortDescription,
    alternates: { canonical: `/projets/${project.slug}` },
    openGraph: {
      title: `${project.title} | Chaima Ghouili`,
      description: project.shortDescription,
      locale: "fr_FR",
      type: "article",
      images: [{ url: project.cover }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#F6F4FA] pt-24 sm:pt-28 page-enter">
        <section className="relative overflow-hidden border-b border-[#DDD5EC] bg-gradient-to-br from-[#F6F4FA] via-[#F1ECF8] to-[#EAF2FA]">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
          <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#8B6BD6]/10 blur-3xl" />
          <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
            <Link href="/#projets" className="inline-flex items-center gap-2 rounded-full border border-[#D8CCEA] bg-white/85 px-4 py-2 text-sm font-medium text-[#3E639F] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#7558C9]">
              <ArrowLeft size={16} />
              Retour aux projets
            </Link>

            <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Détail du projet</p>
                <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-[#262235] sm:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-8 text-[#5E5A70]">{project.shortDescription}</p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {project.technologies.map((t) => (
                    <span key={t} className="inline-flex items-center rounded-full border border-[#DCD3EC] bg-white/90 px-3.5 py-1.5 text-sm font-medium text-[#5E5A70] shadow-sm">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="#galerie" className="inline-flex items-center gap-2 rounded-full bg-[#8B6BD6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(139,107,214,0.25)] transition-all hover:-translate-y-0.5 hover:bg-[#7558C9]">
                    Voir la galerie
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    href={project.github ?? profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C9EA] bg-white px-6 py-3 text-sm font-semibold text-[#3E639F] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-[#F6F2FC] hover:text-[#7558C9]"
                  >
                    <GitHubIcon size={18} />
                    Voir le code sur GitHub
                  </a>
                  <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full border border-[#C7D8EC] bg-white/70 px-6 py-3 text-sm font-semibold text-[#3E639F] transition-all hover:-translate-y-0.5 hover:border-[#8B6BD6] hover:bg-white">
                    Me contacter
                  </Link>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#E8E1F6] to-[#D7E6F7] blur-2xl opacity-70" />
                <div className="gradient-border relative overflow-hidden rounded-[1.8rem] bg-white p-2 shadow-[0_20px_50px_rgba(54,72,107,0.12)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.3rem] bg-[#F1ECFA]">
                    <Image src={project.cover} alt={project.coverAlt} fill preload className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-8 lg:col-span-2">
              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2ECFA] text-[#7558C9]"><Layers size={22} /></span>
                  <h2 className="text-2xl font-semibold text-[#262235]">Présentation du projet</h2>
                </div>
                <p className="mt-5 text-base leading-8 text-[#5E5A70]">{project.longDescription}</p>
                <div className="mt-6 rounded-2xl bg-[#FAF8FD] border border-[#E6DFEF] p-5">
                  <p className="text-sm font-semibold text-[#262235]">Contexte</p>
                  <p className="mt-2 leading-7 text-[#6F6A82]">{project.context}</p>
                </div>
              </div>

              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2ECFA] text-[#7558C9]"><Target size={22} /></span>
                  <h2 className="text-2xl font-semibold text-[#262235]">Objectifs</h2>
                </div>
                <ul className="mt-6 space-y-4">
                  {project.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0EAFA] text-[#8B6BD6]">
                        <CheckCircle2 size={15} />
                      </span>
                      <span className="leading-7 text-[#5E5A70]">{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3FA] text-[#3E639F]"><CheckCircle2 size={22} /></span>
                  <h2 className="text-2xl font-semibold text-[#262235]">Résultats</h2>
                </div>
                <ul className="mt-6 space-y-4">
                  {project.results.map((r) => (
                    <li key={r} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3E639F]" aria-hidden="true" />
                      <span className="leading-7 text-[#5E5A70]">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2ECFA] text-[#7558C9]"><Cpu size={20} /></span>
                  <h3 className="text-lg font-semibold text-[#262235]">Technologies utilisées</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span key={t} className="inline-flex items-center rounded-full bg-[#F2ECFA] px-3 py-1.5 text-xs font-semibold text-[#6A55B0]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#D9CFF0] bg-gradient-to-br from-[#F3EFFA] to-[#EDF3FA] p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#8B6BD6]">Vous avez un projet ?</p>
                <h3 className="mt-3 text-xl font-semibold text-[#262235]">Discutons-en ensemble</h3>
                <p className="mt-2 leading-7 text-[#6F6A82]">Je suis ouverte aux opportunités et aux collaborations en embarqué, IoT et IA.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={project.github ?? profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4C9EA] bg-white px-5 py-3 text-sm font-semibold text-[#3E639F] transition-all hover:border-[#8B6BD6] hover:bg-[#F6F2FC] hover:text-[#7558C9]"
                  >
                    <GitHubIcon size={18} />
                    Voir le code sur GitHub
                  </a>
                  <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#3E639F] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#34588f]">
                    Me contacter
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(54,72,107,0.06)]">
                <p className="flex items-center gap-2 text-sm font-medium text-[#6F6A82]"><Calendar size={16} className="text-[#8B6BD6]" /> Portfolio de Chaima Ghouili</p>
                <p className="mt-3 leading-7 text-[#5E5A70]">Ce projet fait partie de mon parcours en systèmes embarqués, IoT et intelligence artificielle.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="galerie" className="section-anchor border-t border-[#DDD5EC] bg-[#F1EDF7] py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Galerie multimédia</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#262235] sm:text-4xl">
                Photos &amp; vidéos du projet
              </h2>
              <p className="mt-4 leading-8 text-[#6F6A82]">
                Explorez les visuels associés à ce projet. Les emplacements peuvent être remplacés par vos propres photos, captures, schémas et vidéos de démonstration.
              </p>
            </div>
            <div className="mt-10">
              <MediaGallery items={project.media} title={project.title} />
            </div>

            <div className="mt-10 rounded-2xl border border-[#D8CCEA] bg-white p-5 text-sm leading-7 text-[#5E5A70]">
              <p className="font-semibold text-[#262235]">💡 Comment ajouter vos médias ?</p>
              <p className="mt-2">
                Placez vos images dans <code className="rounded bg-[#F2ECFA] px-1.5 py-0.5 text-[#6A55B0]">public/images/</code> et vos vidéos dans <code className="rounded bg-[#F2ECFA] px-1.5 py-0.5 text-[#6A55B0]">public/videos/</code>, puis mettez à jour le chemin correspondant dans <code className="rounded bg-[#F2ECFA] px-1.5 py-0.5 text-[#6A55B0]">app/data/projects.ts</code>. Pour YouTube, utilisez un lien de type <code className="rounded bg-[#F2ECFA] px-1.5 py-0.5 text-[#6A55B0]">https://www.youtube.com/watch?v=...</code>.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-[#DDD5EC] bg-white/70 py-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 sm:flex-row lg:px-8">
            {prev ? (
              <Link href={`/projets/${prev.slug}`} className="group flex items-center gap-3 rounded-2xl border border-[#DDD5EC] bg-[#FAF8FD] px-5 py-4 transition-all hover:border-[#CCBCEF] hover:bg-[#F3EFFA]">
                <ArrowLeft size={18} className="text-[#8B6BD6] transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block text-xs font-medium text-[#6F6A82]">Projet précédent</span>
                  <span className="block text-sm font-semibold text-[#262235]">{prev.title}</span>
                </span>
              </Link>
            ) : <span />}
            {next ? (
              <Link href={`/projets/${next.slug}`} className="group flex items-center justify-end gap-3 rounded-2xl border border-[#DDD5EC] bg-[#FAF8FD] px-5 py-4 text-right transition-all hover:border-[#CCBCEF] hover:bg-[#F3EFFA]">
                <span>
                  <span className="block text-xs font-medium text-[#6F6A82]">Projet suivant</span>
                  <span className="block text-sm font-semibold text-[#262235]">{next.title}</span>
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
