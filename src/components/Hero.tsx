import { useRef } from "react";
import heroImg from "../assets/hero.webp";
import { profile } from "../data";
import { MatrixRain, useTyping } from "./ui";

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const role = useTyping(profile.roles, 85, 1300);

  const onMove = (e: React.PointerEvent) => {
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--mx", "0");
    stage.current?.style.setProperty("--my", "0");
  };

  const layer = (depth: number, extra = "") =>
    ({
      transform: `translate3d(calc(var(--mx,0) * ${depth}px), calc(var(--my,0) * ${depth * 0.6}px), 0) ${extra}`,
      transition: "transform 0.25s ease-out",
    }) as React.CSSProperties;

  return (
    <section
      id="home"
      ref={stage}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative flex min-h-screen flex-col overflow-hidden bg-ink"
      style={{ perspective: "1200px" }}
    >
      {/* Matrix rain */}
      <div className="absolute inset-0 opacity-[0.22]" style={layer(-10)}>
        <MatrixRain />
      </div>
      {/* Glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 50% 55%, rgba(34,229,255,0.28), transparent 70%), radial-gradient(ellipse 80% 40% at 50% 100%, rgba(25,255,163,0.14), transparent 70%)",
        }}
      />
      <div className="scanline" />

      {/* Perspective floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45vh] overflow-hidden opacity-60">
        <div className="grid-floor absolute inset-x-[-30%] bottom-0 h-full" />
      </div>

      {/* Top tag */}
      <div className="relative z-30 mx-auto mt-24 flex w-full max-w-7xl items-center justify-between px-6">
        <div className="font-mono-tech flex items-center gap-2 text-xs tracking-widest text-cyan-200/80 uppercase">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_#19ffa3]" />
          Available for security roles
        </div>
        <div className="font-mono-tech hidden text-xs tracking-widest text-cyan-200/60 uppercase sm:block">
          {profile.githubHandle} · Pakistan
        </div>
      </div>

      {/* Name BEHIND the person */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[17vh] z-10 flex flex-col items-center select-none"
        style={layer(-26, "translateZ(-120px)")}
      >
        <div className="relative">
          <h1
            className="name-fill text-center leading-[0.82] font-bold tracking-tighter"
            style={{ fontSize: "clamp(5rem, 22vw, 21rem)" }}
          >
            {profile.first}
          </h1>
          <h1
            aria-hidden
            className="glitch-layer name-stroke absolute inset-0 text-center leading-[0.82] font-bold tracking-tighter"
            style={{ fontSize: "clamp(5rem, 22vw, 21rem)" }}
          >
            {profile.first}
          </h1>
        </div>
        <div
          className="name-stroke text-center leading-[0.82] font-bold tracking-tighter"
          style={{ fontSize: "clamp(5rem, 22vw, 21rem)" }}
        >
          {profile.last}
        </div>
      </div>

      {/* Person */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
        style={layer(14)}
      >
        <div className="relative">
          <div
            className="absolute inset-x-[-10%] -bottom-4 h-[60%] rounded-full blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(34,229,255,0.45), transparent 70%)" }}
          />
          <img
            src={heroImg}
            alt="Hooded cybersecurity figure"
            className="floaty relative h-[62vh] w-auto max-w-none object-contain sm:h-[78vh]"
            style={{
              filter: "drop-shadow(0 0 30px rgba(34,229,255,0.45)) drop-shadow(0 0 2px rgba(34,229,255,0.9))",
              maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* Foreground info */}
      <div className="relative z-30 mx-auto mt-auto grid w-full max-w-7xl gap-6 px-6 pb-10 md:grid-cols-2" style={layer(30)}>
        <div className="glass max-w-md rounded-2xl p-5">
          <p className="font-mono-tech text-xs tracking-widest text-emerald-300/90 uppercase">
            $ whoami
          </p>
          <p className="mt-1 text-2xl font-bold text-white">
            Hey, I'm <span className="text-cyan-300">Mcki</span>
          </p>
          <p className="font-mono-tech mt-2 min-h-[1.75rem] text-lg text-cyan-100">
            &gt; {role}
            <span className="caret text-emerald-300">▌</span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-cyan-300 px-5 py-2 text-sm font-semibold text-ink shadow-[0_0_24px_rgba(34,229,255,0.55)] transition hover:scale-105"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-cyan-300/40 px-5 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300 hover:bg-cyan-300/10"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="flex items-end justify-start md:justify-end">
          <div className="glass rounded-2xl p-5 text-right max-md:text-left">
            <p className="font-mono-tech text-xs tracking-widest text-cyan-300/80 uppercase">
              Experience includes
            </p>
            <div className="mt-2 flex flex-wrap gap-2 md:justify-end">
              {["Pen Testing", "OSINT", "Kali Linux", "Web Security", "Python"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-cyan-300/25 bg-cyan-300/5 px-3 py-1 text-xs text-cyan-100"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[25] h-24 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
