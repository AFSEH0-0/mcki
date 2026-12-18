import { useCallback, useEffect, useMemo, useState } from "react";
import { GITHUB_USER, additionalProjects, featuredProject, profile } from "../data";
import { Reveal, SectionTitle, Tilt } from "./ui";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  topics?: string[];
  fork: boolean;
  archived: boolean;
}

const CACHE_KEY = `gh-repos-${GITHUB_USER}`;
const TTL = 5 * 60 * 1000;

const langColor: Record<string, string> = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  PHP: "#4F5D95",
  C: "#aaaaaa",
  "C++": "#f34b7d",
  Java: "#b07219",
  Shell: "#89e051",
  "Jupyter Notebook": "#DA5B0B",
  SQL: "#e38c00",
  Go: "#00ADD8",
  Rust: "#dea584",
};

const pretty = (s: string) =>
  s
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

function ago(iso: string) {
  const d = (Date.now() - new Date(iso).getTime()) / 1000;
  if (d < 3600) return `${Math.max(1, Math.floor(d / 60))}m ago`;
  if (d < 86400) return `${Math.floor(d / 3600)}h ago`;
  if (d < 86400 * 30) return `${Math.floor(d / 86400)}d ago`;
  if (d < 86400 * 365) return `${Math.floor(d / (86400 * 30))}mo ago`;
  return `${Math.floor(d / (86400 * 365))}y ago`;
}

export default function Projects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const [updated, setUpdated] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState("All");
  const [spin, setSpin] = useState(false);

  const load = useCallback(async (force = false) => {
    try {
      if (!force) {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const { t, data } = JSON.parse(raw);
          if (Date.now() - t < TTL) {
            setRepos(data);
            setUpdated(t);
            setStatus("ok");
            return;
          }
          // show stale data while refreshing
          setRepos(data);
          setStatus("ok");
        }
      }
    } catch {
      /* ignore */
    }
    setSpin(true);
    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner`,
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!res.ok) throw new Error(String(res.status));
      const data: Repo[] = await res.json();
      const clean = data
        .filter((r) => !r.fork && r.name.toLowerCase() !== GITHUB_USER.toLowerCase())
        .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at));
      setRepos(clean);
      setStatus("ok");
      const t = Date.now();
      setUpdated(t);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ t, data: clean }));
      } catch {
        /* ignore */
      }
    } catch {
      setStatus((s) => (repos.length || s === "ok" ? "ok" : "error"));
    } finally {
      setSpin(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(() => load(true), TTL);
    const vis = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [load]);

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => r.language && set.add(r.language));
    return ["All", ...Array.from(set)];
  }, [repos]);

  const filtered = repos.filter(
    (r) =>
      (lang === "All" || r.language === lang) &&
      (query === "" ||
        (r.name + " " + (r.description ?? "") + " " + (r.topics ?? []).join(" "))
          .toLowerCase()
          .includes(query.toLowerCase()))
  );

  const repoByName = useMemo(() => {
    const m = new Map<string, Repo>();
    repos.forEach((r) => m.set(norm(r.name), r));
    return m;
  }, [repos]);

  const peco = repos.find((r) => norm(r.name).includes("peco"));

  return (
    <section id="projects" className="relative overflow-hidden bg-deep py-28">
      <div className="pointer-events-none absolute right-0 bottom-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionTitle index="04" kicker="Live from GitHub" title="Projects" />

        {/* Featured */}
        <Reveal>
          <Tilt className="glass relative mb-12 overflow-hidden rounded-3xl p-8 sm:p-10" max={4}>
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
            <div className="font-mono-tech mb-3 text-xs tracking-widest text-emerald-300 uppercase">
              ★ Featured · {featuredProject.subtitle}
            </div>
            <h3 className="name-fill text-5xl font-bold sm:text-7xl">{featuredProject.name}</h3>
            <p className="mt-4 max-w-3xl text-lg text-cyan-50/80">{featuredProject.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {featuredProject.stack.map((s) => (
                <span
                  key={s}
                  className="font-mono-tech rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100"
                >
                  {s}
                </span>
              ))}
            </div>
            <a
              href={peco?.html_url ?? profile.github}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-full bg-cyan-300 px-5 py-2 text-sm font-semibold text-ink transition hover:scale-105"
            >
              {peco ? "View repository ↗" : "View on GitHub ↗"}
            </a>
          </Tilt>
        </Reveal>

        {/* Toolbar */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <p className="font-mono-tech text-xs text-cyan-100/70">
              github.com/{GITHUB_USER} · {repos.length} repos
              {updated && ` · synced ${ago(new Date(updated).toISOString())}`}
            </p>
            <button
              onClick={() => load(true)}
              className="font-mono-tech rounded-md border border-cyan-300/30 px-2.5 py-1 text-xs text-cyan-200 transition hover:bg-cyan-300/10"
            >
              <span className={`inline-block ${spin ? "animate-spin" : ""}`}>⟳</span> Refresh
            </button>
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            className="font-mono-tech w-full rounded-lg border border-cyan-300/20 bg-black/40 px-4 py-2 text-sm text-cyan-50 outline-none placeholder:text-cyan-100/30 focus:border-cyan-300 lg:w-72"
          />
        </div>

        {languages.length > 2 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {languages.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`font-mono-tech rounded-full border px-3 py-1 text-xs transition ${
                  lang === l
                    ? "border-cyan-300 bg-cyan-300 text-ink"
                    : "border-cyan-300/25 text-cyan-100/80 hover:border-cyan-300"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        )}

        {/* Repo grid */}
        {status === "loading" && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass h-48 animate-pulse rounded-2xl" />
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="glass rounded-2xl p-6 text-cyan-100/80">
            Couldn't reach the GitHub API right now (rate limit or offline). Showing the project
            archive below —{" "}
            <button onClick={() => load(true)} className="text-cyan-300 underline">
              try again
            </button>{" "}
            or{" "}
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-cyan-300 underline">
              open GitHub
            </a>
            .
          </div>
        )}

        {status === "ok" && filtered.length === 0 && (
          <div className="glass rounded-2xl p-6 text-cyan-100/80">
            {repos.length === 0
              ? "No public repositories yet — new projects will appear here automatically once you push them to GitHub."
              : "No projects match your search."}
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r, i) => (
            <Reveal key={r.id} delay={(i % 3) * 80}>
              <Tilt className="h-full rounded-2xl" max={8}>
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="glass group flex h-full min-h-52 flex-col rounded-2xl p-6 transition hover:border-cyan-300/60 hover:shadow-[0_0_40px_rgba(34,229,255,0.15)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-300">
                      {pretty(r.name)}
                    </h3>
                    <span className="text-cyan-300 transition group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-cyan-50/70">
                    {r.description || "No description yet — add one on GitHub and it will show up here."}
                  </p>
                  {r.topics && r.topics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {r.topics.slice(0, 4).map((t) => (
                        <span key={t} className="font-mono-tech rounded bg-cyan-300/10 px-2 py-0.5 text-[10px] text-cyan-200">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="font-mono-tech mt-4 flex items-center gap-4 text-xs text-cyan-100/60">
                    {r.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: langColor[r.language] ?? "#22e5ff" }}
                        />
                        {r.language}
                      </span>
                    )}
                    <span>★ {r.stargazers_count}</span>
                    <span>⑂ {r.forks_count}</span>
                    <span className="ml-auto">{ago(r.pushed_at)}</span>
                  </div>
                </a>
              </Tilt>
            </Reveal>
          ))}
        </div>

        {/* Archive */}
        <Reveal className="mt-16">
          <h3 className="mb-5 text-2xl font-bold text-white">
            More Projects <span className="text-cyan-300">/ Archive</span>
          </h3>
          <div className="flex flex-wrap gap-3">
            {additionalProjects.map((p) => {
              const match = repoByName.get(norm(p));
              const cls =
                "font-mono-tech rounded-lg border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-sm text-cyan-100 transition hover:-translate-y-1 hover:border-emerald-300 hover:text-emerald-300 hover:shadow-[0_8px_24px_rgba(25,255,163,0.2)]";
              return match ? (
                <a key={p} href={match.html_url} target="_blank" rel="noreferrer" className={cls}>
                  {p} ↗
                </a>
              ) : (
                <span key={p} className={cls}>
                  {p}
                </span>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
