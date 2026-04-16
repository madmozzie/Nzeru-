import Link from "next/link";

import { audienceLabels, getToolkitBySlug } from "@/data/toolkits";
import type { CuratedReference } from "@/lib/types";

import { TagPill } from "@/components/tag-pill";

function getStatusTone(status: CuratedReference["status"]) {
  if (status === "Pronto para usar") {
    return "accent";
  }

  if (status === "Precisa de adaptação") {
    return "warm";
  }

  return "danger";
}

export function CuratedReferenceCard({
  reference,
}: {
  reference: CuratedReference;
}) {
  const relatedToolkit = reference.relatedToolkitSlug
    ? getToolkitBySlug(reference.relatedToolkitSlug)
    : undefined;

  return (
    <article className="card-base h-full">
      <div className="flex flex-wrap gap-2">
        <TagPill tone="accent">{reference.type}</TagPill>
        <TagPill>{reference.language}</TagPill>
        <TagPill tone="warm">{reference.year}</TagPill>
      </div>

      <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">{reference.title}</h3>

      <p className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-[var(--muted)]">
        {reference.institution}
      </p>

      <p className="mt-4 text-base leading-7 text-[var(--muted)]">{reference.summary}</p>

      <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
        <strong className="text-[var(--ink)]">Porque é útil:</strong>{" "}
        {reference.usefulness}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <TagPill>{reference.level}</TagPill>
        <TagPill>{reference.geoTag}</TagPill>
        <TagPill tone={getStatusTone(reference.status)}>{reference.status}</TagPill>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {reference.audience.map((audience) => (
          <TagPill key={audience}>{audienceLabels[audience]}</TagPill>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {reference.tags.map((tag) => (
          <TagPill key={tag}>{tag}</TagPill>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={reference.url}
          target="_blank"
          rel="noreferrer"
          className="button-primary"
        >
          Abrir fonte
        </Link>
        {relatedToolkit ? (
          <Link
            href={`/toolkits/${relatedToolkit.slug}`}
            className="button-secondary"
          >
            Toolkit relacionado
          </Link>
        ) : null}
      </div>
    </article>
  );
}
