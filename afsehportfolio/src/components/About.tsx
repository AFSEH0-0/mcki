import { profile } from "../data";
import { Reveal, SectionTitle, Tilt } from "./ui";

const stats = [
  { n: "3+", l: "Years teaching & mentoring" },
  { n: "3", l: "Cyber internships" },
  { n: "18+", l: "Security & dev projects" },
  { n: "11", l: "Certifications & programmes" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionTitle index="01" kicker="Who am I" title="About" />
      <div className="grid items-start gap-10 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <p className="text-lg leading-relaxed text-cyan-50/80 sm:text-xl">
            <span className="font-semibold text-white">{profile.name}</span> —{" "}
            {profile.summary}
          </p>
          <div className="font-mono-tech mt-8 rounded-xl border border-cyan-300/15 bg-black/40 p-5 text-sm text-cyan-100/80">
            <p>
              <span className="text-emerald-300">mcki@kali</span>
              <span className="text-white">:~$</span> cat focus.txt
            </p>
            <p className="mt-2 text-cyan-200">
              Recon → OSINT → Vulnerability Assessment → Exploitation → Report
            </p>
            <p className="mt-2">
              <span className="text-emerald-300">mcki@kali</span>
              <span className="text-white">:~$</span> <span className="caret">▌</span>
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 100}>
              <Tilt className="glass rounded-2xl p-6">
                <div className="name-fill text-5xl font-bold">{s.n}</div>
                <div className="mt-2 text-sm text-cyan-100/70">{s.l}</div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
