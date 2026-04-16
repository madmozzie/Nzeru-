import Link from "next/link";

import { audienceLabels, getToolkitBySlug } from "@/data/toolkits";
import {
  toolCategoryLabels,
  toolRiskLevelLabels,
  toolUseCaseLabels,
} from "@/data/tools";
import type { Tool } from "@/lib/types";

import { TagPill } from "@/components/tag-pill";

export function ToolDetailHero({ tool }: { tool: Tool }) {
  const relatedToolkit = getToolkitBySlug(tool.relatedToolkitSlug);

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:px-8 md:py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.8fr)]">
      <div className="card-base bg-[radial-gradient(circle_at_top_left,rgba(31,103,86,0.15),transparent_42%),linear-gradient(180deg,#fffdf8_0%,#f3ede1_100%)] p-8 md:p-12">
        <div className="flex flex-wrap gap-2">
          <TagPill tone="accent">{toolCategoryLabels[tool.category]}</TagPill>
          <TagPill tone={tool.riskLevel === "Elevado" ? "danger" : "warm"}>
            {toolRiskLevelLabels[tool.riskLevel]}
          </TagPill>
        </div>
        <h1 className="mt-5 font-serif text-4xl leading-none text-[var(--ink)] md:text-6xl">
          {tool.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">
          {tool.description}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/ferramentas" className="button-primary">
            Voltar ao catálogo
          </Link>
          {relatedToolkit ? (
            <Link
              href={`/toolkits/${relatedToolkit.slug}`}
              className="button-secondary"
            >
              Abrir toolkit relacionado
            </Link>
          ) : null}
        </div>
      </div>

      <aside className="card-base">
        <p className="eyebrow">Leitura rápida</p>
        <p className="mt-5 text-base leading-7 text-[var(--muted)]">{tool.whatItIs}</p>

        <div className="mt-6">
          <p className="text-sm font-semibold text-[var(--ink)]">Pode ajudar</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {tool.audiences.map((audience) => (
              <TagPill key={audience}>{audienceLabels[audience]}</TagPill>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-[var(--ink)]">Tarefas frequentes</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {tool.tasks.map((task) => (
              <TagPill key={task}>{toolUseCaseLabels[task]}</TagPill>
            ))}
          </div>
        </div>
      </aside>
    </section>
  );
}
