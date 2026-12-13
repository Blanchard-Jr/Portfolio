import { ArrowUpRight } from "lucide-react";
import { labs, repos, trainingProjects } from "../data";

export default function Projects() {
  return (
    <section id="labs" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-20">
        <h2 className="text-2xl font-semibold">Labs</h2>
        <p className="mt-3 max-w-xl text-muted">
          Montés sous EVE-NG et Packet Tracer. Chaque lab a son dépôt ou son dossier GitHub avec
          les configurations et la documentation.
        </p>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {labs.map((l) => (
            <article key={l.title} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="font-semibold">{l.title}</h3>
                <p className="mt-1 text-sm text-ok">{l.status}</p>
              </div>
              <div>
                <p className="text-muted">{l.summary}</p>
                <p className="mt-3 font-mono text-xs text-muted">{l.tools}</p>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                >
                  Voir le lab sur GitHub <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-lg border border-line bg-panel p-6">
          <h3 className="font-semibold">Explorer tous les labs</h3>
          <p className="mt-2 text-sm text-muted">
            Chaque lab ci-dessus renvoie vers sa documentation. Pour tout parcourir, voici les
            trois dépôts GitHub.
          </p>
          <ul className="mt-4 grid gap-3">
            {repos.map((r) => (
              <li key={r.name}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                >
                  {r.name} <ArrowUpRight size={14} />
                </a>
                <p className="text-sm text-muted">{r.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-14 text-lg font-semibold">Projets de formation</h3>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-sm text-muted">
          {trainingProjects.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
