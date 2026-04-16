"use client";

import { useMemo, useState } from "react";

import { EmptyState } from "@/components/empty-state";
import { ResourceCategorySection } from "@/components/resource-category-section";
import { ResourceFilterBar } from "@/components/resource-filter-bar";
import { TagPill } from "@/components/tag-pill";
import { resourceCategoryLabels, resources } from "@/data/resources";
import { audienceLabels } from "@/data/toolkits";
import type { ResourceCategory, RoleId } from "@/lib/types";

const orderedCategories = Object.keys(resourceCategoryLabels) as ResourceCategory[];

export function ResourceLibraryClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ResourceCategory | "all">("all");
  const [audience, setAudience] = useState<RoleId | "all">("all");

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesQuery =
        query.length === 0 ||
        [
          resource.title,
          resource.description,
          resource.whenToUse,
          ...resource.tags,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);
      const matchesCategory = category === "all" || resource.category === category;
      const matchesAudience = audience === "all" || resource.audience.includes(audience);

      return matchesQuery && matchesCategory && matchesAudience;
    });
  }, [audience, category, search]);

  const groupedResources = useMemo(
    () =>
      orderedCategories
        .map((key) => ({
          category: key,
          items: filteredResources.filter((resource) => resource.category === key),
        }))
        .filter((section) => section.items.length > 0),
    [filteredResources],
  );

  return (
    <div className="space-y-8">
      <ResourceFilterBar
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        audience={audience}
        onAudienceChange={setAudience}
        categoryOptions={orderedCategories.map((value) => ({
          value,
          label: resourceCategoryLabels[value],
        }))}
        audienceOptions={(
          Object.entries(audienceLabels) as Array<[RoleId, string]>
        ).map(([value, label]) => ({
          value,
          label,
        }))}
      />

      <div className="flex flex-wrap gap-2">
        <TagPill tone="accent">{filteredResources.length} recursos</TagPill>
        {category !== "all" ? <TagPill>{resourceCategoryLabels[category]}</TagPill> : null}
        {audience !== "all" ? <TagPill>{audienceLabels[audience]}</TagPill> : null}
      </div>

      {groupedResources.length ? (
        <div className="space-y-12">
          {groupedResources.map((section) => (
            <ResourceCategorySection
              key={section.category}
              category={section.category}
              resources={section.items}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Nenhum recurso corresponde a esta procura"
          description="Pode ser melhor voltar ao problema que quer resolver primeiro. Os guias ajudam a escolher o tipo de apoio antes de abrir materiais auxiliares."
          ctaHref="/toolkits"
          ctaLabel="Voltar a guias e ferramentas"
        />
      )}
    </div>
  );
}
