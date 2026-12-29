import Link from "next/link";
import { ArrowUpRight, Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "../data/projects";

export function Experience() {
  return (
    <section id="experiences" className="section-anchor relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Expériences professionnelles</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#262235] sm:text-5xl">
            Des expériences au service de <span className="text-[#3E639F]">l&apos;innovation</span>
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#6F6A82]">
            Des projets concrets en entreprise et en laboratoire, du prototype électronique à l&apos;application complète.
          </p>
        </div>

        <div className="relative mt-14">
          {/* vertical line */}
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-[#CDBBEF] via-[#C9D8EC] to-[#CDBBEF] md:left-1/2 md:-translate-x-px" aria-hidden="true" />

          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div key={exp.slug} className="relative md:grid md:grid-cols-2 md:gap-8">
                  {/* dot */}
                  <Link
                    href={`/experiences/${exp.slug}`}
                    aria-label={`Voir le détail du stage ${exp.company}`}
                    className="absolute left-[9px] top-6 z-10 flex h-[13px] w-[13px] items-center justify-center rounded-full border-[3px] border-[#F6F4FA] transition-transform duration-300 hover:scale-125 focus-visible:scale-125 md:left-1/2 md:-translate-x-1/2"
                    style={{ backgroundColor: exp.accent }}
                  >
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-15" style={{ backgroundColor: exp.accent }} />
                  </Link>

                  <div className={`pl-10 md:pl-0 ${isLeft ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"}`}>
                    <Link href={`/experiences/${exp.slug}`} className="group block focus:outline-none" aria-label={`Ouvrir la page du stage ${exp.role} chez ${exp.company}`}>
                      <article className="rounded-2xl border border-[#DDD5EC] bg-white/90 p-5 shadow-[0_4px_14px_rgba(54,72,107,0.05)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#CBBBEA] group-hover:shadow-[0_12px-28px_rgba(54,72,107,0.10)] group-focus-visible:-translate-y-1 group-focus-visible:border-[#CBBBEA] group-focus-visible:shadow-[0_12px_28px_rgba(54,72,107,0.10)] sm:p-6">
                        <div className={`flex flex-wrap items-center gap-2 ${isLeft ? "md:justify-end" : ""}`}>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECFA] px-2.5 py-1 text-[11px] font-semibold text-[#7558C9]">
                            <Calendar size={12} />
                            {exp.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FB] px-2.5 py-1 text-[11px] font-medium text-[#5679B8]">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                        </div>

                        <div className={`mt-4 flex items-start gap-3 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F1EBFA] to-[#EAF1FA] text-[#7558C9] ring-1 ring-[#E4DCEF] transition-transform duration-300 group-hover:scale-105">
                            <Briefcase size={18} />
                          </div>
                          <div className={`min-w-0 ${isLeft ? "md:text-right" : ""}`}>
                            <h3 className="text-lg font-semibold leading-snug text-[#262235] transition-colors group-hover:text-[#3E639F]">{exp.role}</h3>
                            <p className="mt-1 text-sm font-medium text-[#3E639F]">{exp.company}</p>
                          </div>
                        </div>

                        <p className={`mt-3 text-sm leading-7 text-[#5E5A70] ${isLeft ? "md:text-right" : ""}`}>{exp.description}</p>

                        <ul className={`mt-4 space-y-1.5 ${isLeft ? "md:text-right" : ""}`}>
                          {exp.highlights.slice(0, 3).map((h) => (
                            <li key={h} className={`flex items-start gap-2 text-[13px] leading-6 text-[#6F6A82] ${isLeft ? "md:flex-row-reverse" : ""}`}>
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: exp.accent }} aria-hidden="true" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        <div className={`mt-4 flex flex-wrap gap-1.5 ${isLeft ? "md:justify-end" : ""}`}>
                          {exp.technologies.slice(0, 4).map((t) => (
                            <span key={t} className="inline-flex items-center rounded-full border border-[#E3DBEF] bg-[#F9F7FC] px-2.5 py-1 text-[11px] font-medium text-[#5E5A70]">
                              {t}
                            </span>
                          ))}
                          {exp.technologies.length > 4 && (
                            <span className="inline-flex items-center rounded-full border border-[#DCE7F5] bg-[#F5F8FC] px-2.5 py-1 text-[11px] font-medium text-[#5679B8]">
                              +{exp.technologies.length - 4}
                            </span>
                          )}
                        </div>

                        <div className={`mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#3E639F] transition-all group-hover:gap-3 group-hover:text-[#7558C9] ${isLeft ? "md:flex-row-reverse" : ""}`}>
                          Voir les détails
                          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </div>
                      </article>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
