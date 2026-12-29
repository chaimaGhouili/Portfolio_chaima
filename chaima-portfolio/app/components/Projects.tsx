import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { projects } from "../data/projects";

export function Projects() {
  return (
    <section id="projets" className="section-anchor relative bg-[#F1EDF7] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D0C2EC] to-transparent" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Mes projets</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#262235] sm:text-5xl">
              Des réalisations <span className="text-[#3E639F]">concrètes</span> &amp; innovantes
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#6F6A82]">
              Découvrez une sélection de projets en systèmes embarqués, IoT, intelligence artificielle et développement logiciel.
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center rounded-full border border-[#DCD0F2] bg-white px-4 py-2 text-sm font-medium text-[#6A55B0] shadow-sm">
              {projects.length} projets
            </span>
          </div>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DDD5EC] bg-white shadow-[0_8px_24px_rgba(66,103,168,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(66,103,168,0.12)]"
            >
              <Link href={`/projets/${project.slug}`} className="relative block overflow-hidden bg-[#F1ECFA]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.cover}
                    alt={project.coverAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#262235]/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  {project.media.some((m) => m.type === "video" || m.type === "youtube") && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-xs font-semibold text-[#3E639F] shadow-sm backdrop-blur">
                      <PlayCircle size={14} className="text-[#8B6BD6]" />
                      Vidéo
                    </span>
                  )}
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#3E639F] shadow-sm backdrop-blur transition-transform duration-300 group-hover:scale-110 group-hover:text-[#8B6BD6]">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B6BD6]">Projet</p>
                <h3 className="mt-2 text-xl font-semibold leading-snug text-[#262235]">
                  <Link href={`/projets/${project.slug}`} className="transition-colors hover:text-[#3E639F]">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#6F6A82]">{project.shortDescription}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full bg-[#F1ECF9] px-3 py-1 text-[11px] font-semibold text-[#6A55B0]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="inline-flex items-center rounded-full bg-[#EEF3FA] px-3 py-1 text-[11px] font-semibold text-[#5679B8]">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-[#E8E1F0]">
                  <Link
                    href={`/projets/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#3E639F] transition-all group-hover:gap-3 hover:text-[#8B6BD6]"
                  >
                    Découvrir le projet
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
