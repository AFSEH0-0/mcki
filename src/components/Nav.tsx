import { useEffect, useState } from "react";
import { profile } from "../data";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Credentials", "#credentials"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-cyan-300/10 bg-ink/80 backdrop-blur-xl" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-mono-tech flex items-center gap-2 text-sm text-white">
          <span className="text-emerald-300">@</span>
          <span className="font-semibold">{profile.handle}</span>
          <span className="text-cyan-300">.pentester</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              className="text-sm text-cyan-100/70 transition hover:text-cyan-300 hover:[text-shadow:0_0_12px_#22e5ff]"
            >
              {l}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${profile.email}`}
          className="hidden rounded-full border border-cyan-300/40 px-4 py-1.5 text-sm text-cyan-100 transition hover:bg-cyan-300 hover:text-ink lg:block"
        >
          Hire me
        </a>
        <button
          className="text-2xl text-cyan-200 lg:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="border-t border-cyan-300/10 bg-ink/95 px-6 py-4 backdrop-blur-xl lg:hidden">
          {links.map(([l, h]) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="block py-2 text-cyan-100/80"
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
