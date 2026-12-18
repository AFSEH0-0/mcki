import About from "./components/About";
import Contact from "./components/Contact";
import Credentials from "./components/Credentials";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import { profile, ringSkills } from "./data";

function Marquee() {
  const items = [...ringSkills, "Penetration Testing", "Vulnerability Assessment", "Reconnaissance"];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-cyan-300/10 bg-ink py-4">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((s, i) => (
          <span key={i} className="font-mono-tech text-sm tracking-widest text-cyan-300/60 uppercase">
            <span className="mr-10 text-emerald-300">◆</span>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-ink">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Credentials />
      <Contact />
      <footer className="border-t border-cyan-300/10 bg-ink px-6 py-8 text-center">
        <p className="font-mono-tech text-xs text-cyan-100/50">
          © {new Date().getFullYear()} {profile.name} · Built with React · Projects synced live from GitHub
        </p>
      </footer>
    </div>
  );
}
