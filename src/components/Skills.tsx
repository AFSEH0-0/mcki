import { ringSkills, skillGroups } from "../data";
import { Reveal, SectionTitle, Tilt } from "./ui";

function Ring() {
  return (
    <div
      className="relative mx-auto hidden h-[120px] w-full overflow-hidden items-center md:flex"
    >
      <div className="marquee flex w-max gap-4">
        {[...ringSkills, ...ringSkills].map((s, i) => (
  <div
    key={`${s}-${i}`}
    className="font-mono-tech flex h-[70px] w-[170px] shrink-0 items-center justify-center rounded-xl border border-cyan-300/40 bg-gradient-to-br from-cyan-300/15 to-emerald-300/10 text-sm font-semibold text-cyan-50 shadow-[0_0_25px_rgba(34,229,255,0.25)] backdrop-blur-sm"
  >
    {s}
  </div>
))}
      </div>
      <div className="pointer-events-none absolute bottom-0 h-8 w-[70%] rounded-[50%] bg-cyan-300/20 blur-2xl" />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden bg-deep py-28">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionTitle index="02" kicker="Arsenal" title="Technical Skills" />
        <Ring />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 80} className={g.title === "Tools" ? "lg:col-span-2" : ""}>
              <Tilt className="glass h-full rounded-2xl p-6" max={7}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-300/10 text-xl">
                    {g.icon}
                  </span>
                  <h3 className="text-xl font-bold text-white">{g.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="font-mono-tech rounded-md border border-cyan-300/20 bg-cyan-300/5 px-2.5 py-1 text-xs text-cyan-100 transition hover:border-emerald-300 hover:text-emerald-300 hover:shadow-[0_0_14px_rgba(25,255,163,0.4)]"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
