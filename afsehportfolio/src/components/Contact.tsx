import { useState } from "react";
import { profile } from "../data";
import { Reveal, SectionTitle, Tilt } from "./ui";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "✉" },
  { label: "GitHub", value: profile.githubHandle, href: profile.github, icon: "⌥" },
  { label: "LinkedIn", value: profile.linkedinHandle, href: profile.linkedin, icon: "in" },
  { label: "Portfolio", value: "mckisportfolio.vercel.app", href: profile.portfolio, icon: "◈" },
];

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${f.name}`);
    const body = encodeURIComponent(`${f.msg}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const input =
    "font-mono-tech w-full rounded-lg border border-cyan-300/20 bg-black/40 px-4 py-3 text-sm text-cyan-50 outline-none placeholder:text-cyan-100/30 focus:border-cyan-300 focus:shadow-[0_0_20px_rgba(34,229,255,0.2)]";

  return (
    <section id="contact" className="relative overflow-hidden bg-deep py-28">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionTitle index="06" kicker="Open a connection" title="Contact" />
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="grid gap-4">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 80}>
                <Tilt className="rounded-2xl" max={5}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="glass group flex items-center gap-4 rounded-2xl p-5 transition hover:border-cyan-300/60"
                  >
                    <span className="font-mono-tech flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/10 text-lg text-cyan-300">
                      {c.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-mono-tech block text-xs tracking-widest text-cyan-100/50 uppercase">
                        {c.label}
                      </span>
                      <span className="block truncate text-white group-hover:text-cyan-300">{c.value}</span>
                    </span>
                    <span className="text-cyan-300 transition group-hover:translate-x-1">→</span>
                  </a>
                </Tilt>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <form onSubmit={send} className="glass grid gap-4 rounded-3xl p-7">
              <p className="font-mono-tech text-xs text-emerald-300">$ ./send_message.sh</p>
              <input
                required
                className={input}
                placeholder="Your name"
                value={f.name}
                onChange={(e) => setF({ ...f, name: e.target.value })}
              />
              <input
                required
                type="email"
                className={input}
                placeholder="Your email"
                value={f.email}
                onChange={(e) => setF({ ...f, email: e.target.value })}
              />
              <textarea
                required
                rows={5}
                className={input}
                placeholder="Tell me about your security needs…"
                value={f.msg}
                onChange={(e) => setF({ ...f, msg: e.target.value })}
              />
              <button className="rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-6 py-3 font-semibold text-ink shadow-[0_0_30px_rgba(34,229,255,0.4)] transition hover:scale-[1.02]">
                Send Message →
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
