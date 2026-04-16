import Link from "next/link";

import type { Pathway } from "@/lib/types";

export function PathwayCard({
  pathway,
  toolkitTitles,
  labels,
}: {
  pathway: Pathway;
  toolkitTitles: Record<string, string>;
  labels: {
    viewToolkits: string;
    commonUses: string;
    commonRisks: string;
    suggestedToolkits: string;
    recommendedSequence: string;
  };
}) {
  return (
    <article id={pathway.slug} className="card-base">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">{pathway.role}</p>
          <h3 className="mt-4 font-serif text-3xl text-[var(--ink)]">{pathway.summary}</h3>
        </div>
        <Link href="/toolkits" className="pill pill-accent">
          {labels.viewToolkits}
        </Link>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-[var(--ink)]">{labels.commonUses}</p>
          <ul className="mt-4 space-y-3 text-base leading-7 text-[var(--muted)]">
            {pathway.useCases.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--ink)]">{labels.commonRisks}</p>
          <ul className="mt-4 space-y-3 text-base leading-7 text-[var(--muted)]">
            {pathway.risks.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--gold-strong)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-soft)] p-5">
          <p className="text-sm font-semibold text-[var(--ink)]">{labels.suggestedToolkits}</p>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--muted)]">
            {pathway.suggestedToolkitSlugs.map((slug) => (
              <li key={slug}>
                {toolkitTitles[slug] ?? slug}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-soft)] p-5">
          <p className="text-sm font-semibold text-[var(--ink)]">{labels.recommendedSequence}</p>
          <ol className="mt-4 space-y-3 text-sm leading-6 text-[var(--muted)]">
            {pathway.learningSequence.map((item, index) => (
              <li key={item} className="flex gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface)] text-xs font-semibold text-[var(--ink)]">
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}
