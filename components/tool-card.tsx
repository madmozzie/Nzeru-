import Link from "next/link";

import { audienceLabels, getToolkitBySlug } from "@/data/toolkits";
import {
  toolCategoryLabels,
  toolRiskLevelLabels,
  toolUseCaseLabels,
} from "@/data/tools";
import type { Tool } from "@/lib/types";

import { TagPill } from "@/components/tag-pill";

export function ToolCard({ tool }: { tool: Tool }) {
  const relatedToolkit = getToolkitBySlug(tool.relatedToolkitSlug);

  return (
    <article className="card-base h-full">
      <div className="flex flex-wrap gap-2">
        <TagPill tone="accent">{toolCategoryLabels[tool.category]}</TagPill>
        <TagPill tone={tool.riskLevel === "Elevado" ? "danger" : "warm"}>
          {toolRiskLevelLabels[tool.riskLevel]}
        </TagPill>
      </div>
      <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">{tool.title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">{tool.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {tool.tasks.slice(0, 3).map((task) => (
          <TagPill key={task}>{toolUseCaseLabels[task]}</TagPill>
        ))}
      </div>

      <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
        <strong className="text-[var(--ink)]">Pode ajudar:</strong>{" "}
        {tool.audiences.map((audience) => audienceLabels[audience]).join(", ")}
      </p>

      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
        <strong className="text-[var(--ink)]">Quando este ajuda:</strong>{" "}
        {tool.usefulFor[0]}
      </p>

      {relatedToolkit ? (
        <Link
          href={`/toolkits/${relatedToolkit.slug}`}
          className="mt-5 inline-flex text-sm font-semibold text-[var(--accent-strong)]"
        >
          Toolkit relacionado: {relatedToolkit.title}
        </Link>
      ) : null}

      <Link
        href={`/ferramentas/${tool.slug}`}
        className="button-primary mt-6 px-4 py-2"
      >
        Ver detalhe da ferramenta
      </Link>
    </article>
  );
}
