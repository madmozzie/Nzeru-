import Link from "next/link";

import { audienceLabels, getToolkitBySlug } from "@/data/toolkits";
import { getToolBySlug } from "@/data/tools";
import type { Resource } from "@/lib/types";

import { TagPill } from "@/components/tag-pill";

export function ResourceDownloadCard({ resource }: { resource: Resource }) {
  const relatedToolkit = getToolkitBySlug(resource.relatedToolkitSlug);
  const relatedTool = resource.relatedToolSlug
    ? getToolBySlug(resource.relatedToolSlug)
    : undefined;

  return (
    <article id={resource.slug} className="card-base h-full scroll-mt-28">
      <div className="flex flex-wrap gap-2">
        <TagPill tone="accent">{resource.type}</TagPill>
        <TagPill>{resource.format}</TagPill>
        <TagPill tone="warm">{resource.estimatedTime}</TagPill>
      </div>

      <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">{resource.title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">{resource.description}</p>

      <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
        <strong className="text-[var(--ink)]">Quando usar:</strong> {resource.whenToUse}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {resource.audience.map((audience) => (
          <TagPill key={audience}>{audienceLabels[audience]}</TagPill>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {resource.tags.map((tag) => (
          <TagPill key={tag}>{tag}</TagPill>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <span className="inline-flex rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white">
          {resource.actionLabel}
        </span>
        {relatedToolkit ? (
          <Link
            href={`/toolkits/${relatedToolkit.slug}`}
            className="button-secondary px-4 py-2"
          >
            Toolkit relacionado
          </Link>
        ) : null}
        {relatedTool ? (
          <Link
            href={`/ferramentas/${relatedTool.slug}`}
            className="button-secondary px-4 py-2"
          >
            Ferramenta relacionada
          </Link>
        ) : null}
      </div>
    </article>
  );
}
