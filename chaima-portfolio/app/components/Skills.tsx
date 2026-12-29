import { BrainCircuit, Code2, Cpu, Radio } from "lucide-react";

const categories = [
  {
    icon: Cpu,
    title: "Systèmes embarqués & IoT",
    color: "from-[#F0EAF9] to-[#E8E1F6]",
    accent: "text-[#7558C9]",
    items: ["STM32", "ESP32", "Raspberry Pi", "Embedded Linux", "KiCad", "PCB Design", "C", "C++", "Python"],
  },
  {
    icon: BrainCircuit,
    title: "Intelligence artificielle & vision",
    color: "from-[#EDF4FF] to-[#D7E6F7]",
    accent: "text-[#3E639F]",
    items: ["TensorFlow", "TensorFlow Lite", "PyTorch", "YOLOv8", "FaceNet", "OpenCV", "MediaPipe", "Scikit-learn", "Pandas"],
  },
  {
    icon: Code2,
    title: "Développement logiciel",
    color: "from-[#F1ECF9] to-[#EDF4FF]",
    accent: "text-[#6A57B8]",
    items: ["Java", "JavaScript", "TypeScript", "React", "Next.js", "Flutter", "REST API", "GraphQL"],
  },
  {
    icon: Radio,
    title: "Communication & systèmes",
    color: "from-[#EEF6FF] to-[#E8E1F6]",
    accent: "text-[#3E639F]",
    items: ["UART", "I2C", "SPI", "CAN", "MQTT", "MQTT/TLS", "GSM/GPRS", "GPS", "FreeRTOS"],
  },
];

export function Skills() {
  return (
    <section id="competences" className="section-anchor relative bg-[#F1EDF7] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D0C2EC] to-transparent" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6BD6]">Mes compétences</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#262235] sm:text-5xl">
            Un profil à la croisée du <span className="text-[#3E639F]">matériel</span> et du logiciel
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#6F6A82]">
            Des compétences techniques variées pour concevoir des systèmes complets, du capteur à l&apos;application.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="group rounded-3xl border border-[#DDD5EC] bg-white p-7 shadow-[0_8px_24px_rgba(66,103,168,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(66,103,168,0.10)]"
              >
                <div className="flex items-start gap-4">
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.color} ${cat.accent} ring-1 ring-[#E8E1F7]`}>
                    <Icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#262235]">{cat.title}</h3>
                    <p className="mt-1 text-sm text-[#6F6A82]">{cat.items.length} technologies &amp; outils</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full border border-[#E0D7ED] bg-[#F6F4FA] px-3.5 py-1.5 text-sm font-medium text-[#4F4A63] transition-colors group-hover:border-[#D8CCF5] group-hover:bg-[#F7F3FF]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
