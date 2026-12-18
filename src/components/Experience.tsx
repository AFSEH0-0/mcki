import { experience } from "../data";
import { Reveal, SectionTitle, Tilt } from "./ui";

const tagStyle: Record<string, string> = {
  security: "border-emerald-300/50 text-emerald-300 bg-emerald-300/10",
  data: "border-cyan-300/50 text-cyan-300 bg-cyan-300/10",
  ops: "border-slate-400/40 text-slate-300 bg-slate-400/10",
};
const tagLabel: Record<string, string> = { security: "Cybersecurity", data: "Data", ops: "Teaching & Ops" };

export default function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionTitle index="03" kicker="Career log" title="Experience" />
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-cyan-300 via-cyan-300/30 to-transparent md:left-1/2" />
        {experience.map((e, i) => {
          const left = i % 2 === 0;
          return (
            <div
              key={e.company + e.role}
              className={`relative mb-10 pl-12 md:w-1/2 md:pl-0 ${
                left ? "md:pr-12" : "md:ml-auto md:pl-12"
              }`}
            >
              <span
                className={`absolute top-8 left-[10px] h-3.5 w-3.5 rounded-full border-2 border-cyan-300 bg-ink shadow-[0_0_16px_#22e5ff] md:left-auto ${
                  left ? "md:-right-[7px]" : "md:-left-[7px]"
                }`}
              />
              <Reveal delay={60}>
                <Tilt className="glass rounded-2xl p-6" max={6}>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono-tech rounded-full border px-2.5 py-0.5 text-[10px] tracking-wider uppercase ${tagStyle[e.tag]}`}
                    >
                      {tagLabel[e.tag]}
                    </span>
                    <span className="font-mono-tech text-xs text-cyan-200/60">{e.period}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{e.role}</h3>
                  <p className="text-cyan-300">{e.company}</p>
                  <p className="font-mono-tech mt-1 text-xs text-cyan-100/50">{e.type}</p>
                  <p className="mt-3 text-sm leading-relaxed text-cyan-50/75">{e.text}</p>
                </Tilt>
              </Reveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
