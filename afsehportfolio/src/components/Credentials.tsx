import { certifications, education, training } from "../data";
import { Reveal, SectionTitle, Tilt } from "./ui";

export default function Credentials() {
  return (
    <section id="credentials" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionTitle index="05" kicker="Learning & proof" title="Training & Certifications" />

      <div className="grid gap-6 md:grid-cols-3">
        {training.map((t, i) => (
          <Reveal key={t.name} delay={i * 100}>
            <Tilt className="glass h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">{t.name}</h3>
                {t.badge && (
                  <span className="font-mono-tech rounded-full bg-emerald-300/15 px-2.5 py-0.5 text-[10px] text-emerald-300 uppercase">
                    ✓ {t.badge}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-cyan-50/75">{t.text}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <h3 className="mb-6 text-2xl font-bold text-white">
              Courses & <span className="text-cyan-300">Certification</span>
            </h3>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={(i % 2) * 70}>
                <div className="glass group flex h-full items-start gap-3 rounded-xl p-4 transition hover:border-emerald-300/50">
                  <span className="mt-0.5 text-emerald-300">✓</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">{c.name}</p>
                    <p className="font-mono-tech mt-1 text-xs text-cyan-100/55">{c.org}</p>
                  </div>
                  <span className="font-mono-tech text-xs text-cyan-300">{c.year}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={150}>
          <h3 className="mb-6 text-2xl font-bold text-white">
            <span className="text-cyan-300">Education</span>
          </h3>
          <Tilt className="glass rounded-2xl p-7">
            <div className="text-4xl">🎓</div>
            <h4 className="mt-4 text-xl font-bold text-white">{education.degree}</h4>
            <p className="text-cyan-300">{education.school}</p>
            <p className="font-mono-tech mt-3 text-sm text-cyan-100/60">Class of {education.year}</p>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
