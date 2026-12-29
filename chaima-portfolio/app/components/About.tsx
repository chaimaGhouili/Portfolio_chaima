import { Cpu, Heart, Lightbulb, Rocket } from "lucide-react";

const highlights = [
  { icon: Cpu, title: "Systèmes embarqués", text: "Conception de solutions mêlant électronique, microcontrôleurs et programmation bas niveau." },
  { icon: Lightbulb, title: "IA & innovation", text: "Intégration de l'intelligence artificielle pour rendre les systèmes plus utiles et autonomes." },
  { icon: Rocket, title: "Du concept au prototype", text: "Transformation d'idées en réalisations concrètes, fonctionnelles et orientées impact." },
];

export function About() {
  return (
    <section id="a-propos" className="section-anchor relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">À propos</p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#262235] sm:text-5xl">
              Concevoir des solutions <span className="text-[#3E639F]">intelligentes</span> et utiles
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-[#5E5A70]">
              <p>
                Spécialisée en systèmes embarqués et IoT, je suis passionnée par la conception de solutions intelligentes associant électronique, programmation, intelligence artificielle et systèmes connectés.
              </p>
              <p>
                J&apos;aime transformer des idées en prototypes fonctionnels et développer des solutions innovantes allant du matériel électronique aux applications intelligentes.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-[#E2D9EE] bg-gradient-to-r from-[#F6F2FC] to-[#F3F8FF] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#8B6BD6] shadow-sm">
                <Heart size={22} />
              </div>
              <p className="text-base leading-7 text-[#5E5A70]">
                <span className="font-semibold text-[#262235]">Ce qui me motive :</span> créer des technologies qui relient le monde physique au numérique, avec un vrai sens pratique.
              </p>
            </div>
          </div>

          <div className="grid gap-5">
            {highlights.map((h) => {
              const Icon = h.icon;
              return (
                <div
                  key={h.title}
                  className="group flex gap-5 rounded-2xl border border-[#DDD5EC] bg-white p-6 shadow-[0_6px_18px_rgba(66,103,168,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(66,103,168,0.10)]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F0EAF9] to-[#EAF3FF] text-[#7558C9] ring-1 ring-[#DDD1EE] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={26} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#262235]">{h.title}</h3>
                    <p className="mt-1.5 leading-7 text-[#6F6A82]">{h.text}</p>
                  </div>
                </div>
              );
            })}
            <div className="grid grid-cols-3 gap-4 pt-2">
              {[
                { value: "8+", label: "Projets réalisés" },
                { value: "4", label: "Stages & expériences" },
                { value: "5+", label: "Domaines techniques" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-[#DDD5EC] bg-[#F6F4FA] px-4 py-5 text-center">
                  <p className="font-display text-3xl font-bold text-[#3E639F]">{s.value}</p>
                  <p className="mt-1 text-xs font-medium leading-5 text-[#6F6A82] sm:text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
