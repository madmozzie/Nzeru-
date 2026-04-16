"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { audienceLabels, toolkitCategoryLabels } from "@/data/toolkits";
import type { RoleId, Toolkit, ToolkitCategory } from "@/lib/types";

type FilterBarProps = {
  toolkits: Toolkit[];
  categories: ToolkitCategory[];
};

const roleOptions: Array<{ value: "all" | RoleId; label: string }> = [
  { value: "all", label: "Todos os perfis" },
  { value: "estudante", label: "Estudante" },
  { value: "docente", label: "Docente" },
  { value: "pesquisador", label: "Pesquisador" },
  { value: "instituicao", label: "Instituição" },
];

export function FilterBar({ toolkits, categories }: FilterBarProps) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<"all" | RoleId>("all");
  const [category, setCategory] = useState<"all" | ToolkitCategory>("all");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return toolkits.filter((toolkit) => {
      const byRole = role === "all" || toolkit.audience.includes(role);
      const byCategory = category === "all" || toolkit.category === category;
      const byQuery =
        normalized.length === 0 ||
        `${toolkit.title} ${toolkit.shortDescription} ${toolkit.intro}`
          .toLowerCase()
          .includes(normalized);

      return byRole && byCategory && byQuery;
    });
  }, [category, query, role, toolkits]);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow-soft)] md:grid-cols-[1.3fr_1fr_1fr]">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--ink)]">Pesquisar</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ex.: escrita, referências, prompting"
            className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--ink)]">Perfil</span>
          <select
            value={role}
            onChange={(event) => setRole(event.target.value as "all" | RoleId)}
            className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
          >
            {roleOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-[var(--ink)]">Categoria</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as "all" | ToolkitCategory)}
            className="w-full rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
          >
            <option value="all">Todas as categorias</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {toolkitCategoryLabels[item]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap justify-between gap-4">
        <p className="text-sm text-[var(--muted)]">
          {filtered.length} toolkit{filtered.length === 1 ? "" : "s"} encontrados
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((toolkit) => (
          <Link
            key={toolkit.slug}
            href={`/toolkits/${toolkit.slug}`}
            className="card-base block transition hover:-translate-y-1"
          >
            <div className="flex flex-wrap gap-2">
              <span className="pill pill-accent">
                {toolkitCategoryLabels[toolkit.category]}
              </span>
              <span className="pill">{toolkit.level}</span>
            </div>
            <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">{toolkit.title}</h3>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">
              {toolkit.shortDescription}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {toolkit.audience.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]"
                >
                  {audienceLabels[item]}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
