"use client";

import { useMemo, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { ToolCard } from "@/components/tool-card";
import { TagPill } from "@/components/tag-pill";
import { audienceLabels } from "@/data/toolkits";
import { toolCategoryLabels, toolUseCaseLabels, tools } from "@/data/tools";
import type { RoleId, ToolCategory, ToolUseCase } from "@/lib/types";

const taskOptions = Object.entries(toolUseCaseLabels).map(([value, label]) => ({
  value: value as ToolUseCase,
  label,
}));

const categoryOptions = Object.entries(toolCategoryLabels).map(([value, label]) => ({
  value: value as ToolCategory,
  label,
}));

const audienceOptions = Object.entries(audienceLabels).map(([value, label]) => ({
  value: value as RoleId,
  label,
}));

export function ToolsCatalogClient() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<RoleId | "all">("all");
  const [category, setCategory] = useState<ToolCategory | "all">("all");
  const [task, setTask] = useState<ToolUseCase | "all">("all");

  const filteredTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchesQuery =
        query.length === 0 ||
        [
          tool.title,
          tool.description,
          ...tool.usefulFor,
          ...tool.goodAcademicUseCases,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      const matchesRole = role === "all" || tool.audiences.includes(role);
      const matchesCategory = category === "all" || tool.category === category;
      const matchesTask = task === "all" || tool.tasks.includes(task);

      return matchesQuery && matchesRole && matchesCategory && matchesTask;
    });
  }, [category, role, search, task]);

  return (
    <div className="space-y-8">
      <div className="card-base">
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(180px,1fr))]">
          <label className="flex flex-col gap-2 text-sm font-medium text-[var(--ink)]">
            Procurar ferramenta
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Ex.: pesquisa, citações, financiamento, aula..."
              className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(31,103,86,0.12)]"
            />
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[var(--ink)]">
            Público
            <select
              value={role}
              onChange={(event) => setRole(event.target.value as RoleId | "all")}
              className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(31,103,86,0.12)]"
            >
              <option value="all">Todos</option>
              {audienceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[var(--ink)]">
            Categoria
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as ToolCategory | "all")}
              className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(31,103,86,0.12)]"
            >
              <option value="all">Todas</option>
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2 text-sm font-medium text-[var(--ink)]">
            Tarefa
            <select
              value={task}
              onChange={(event) => setTask(event.target.value as ToolUseCase | "all")}
              className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(31,103,86,0.12)]"
            >
              <option value="all">Todas</option>
              {taskOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <TagPill tone="accent">{filteredTools.length} resultados</TagPill>
          {role !== "all" ? <TagPill>{audienceLabels[role]}</TagPill> : null}
          {category !== "all" ? <TagPill>{toolCategoryLabels[category]}</TagPill> : null}
          {task !== "all" ? <TagPill>{toolUseCaseLabels[task]}</TagPill> : null}
          <TagPill>Pesquisa</TagPill>
          <TagPill>Citações</TagPill>
          <TagPill>Financiamento</TagPill>
        </div>
      </div>

      {filteredTools.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nenhuma ferramenta corresponde a estes filtros"
          description="Experimente retirar uma categoria, procurar por outra tarefa ou abrir um toolkit primeiro para clarificar de que tipo de apoio realmente precisa."
          ctaHref="/toolkits"
          ctaLabel="Voltar a guias e ferramentas"
        />
      )}
    </div>
  );
}
