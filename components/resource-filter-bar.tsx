"use client";

import type { ResourceCategory, RoleId } from "@/lib/types";

type ResourceFilterBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  category: ResourceCategory | "all";
  onCategoryChange: (value: ResourceCategory | "all") => void;
  audience: RoleId | "all";
  onAudienceChange: (value: RoleId | "all") => void;
  categoryOptions: Array<{ value: ResourceCategory; label: string }>;
  audienceOptions: Array<{ value: RoleId; label: string }>;
};

export function ResourceFilterBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  audience,
  onAudienceChange,
  categoryOptions,
  audienceOptions,
}: ResourceFilterBarProps) {
  return (
    <div className="card-base">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(180px,1fr)_minmax(180px,1fr)]">
        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--ink)]">
          Procurar recurso
          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Ex.: checklist, prompts, glossário..."
            className="rounded-2xl border border-[var(--line)] bg-white px-4 py-3 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(31,103,86,0.12)]"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-[var(--ink)]">
          Categoria
          <select
            value={category}
            onChange={(event) =>
              onCategoryChange(event.target.value as ResourceCategory | "all")
            }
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
          Público
          <select
            value={audience}
            onChange={(event) => onAudienceChange(event.target.value as RoleId | "all")}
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
      </div>
    </div>
  );
}
