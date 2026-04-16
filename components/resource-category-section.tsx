import { resourceCategoryLabels } from "@/data/resources";
import type { Resource, ResourceCategory } from "@/lib/types";

import { ResourceDownloadCard } from "@/components/resource-download-card";

export function ResourceCategorySection({
  category,
  resources,
}: {
  category: ResourceCategory;
  resources: Resource[];
}) {
  return (
    <section className="space-y-6">
      <div className="max-w-3xl">
        <p className="eyebrow">{resourceCategoryLabels[category]}</p>
        <h2 className="mt-4 font-serif text-3xl text-[var(--ink)] md:text-4xl">
          {resourceCategoryLabels[category]}
        </h2>
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">
          Materiais de apoio reutilizáveis para aplicar, ensinar, verificar ou
          estruturar uso responsável de IA no contexto académico.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {resources.map((resource) => (
          <ResourceDownloadCard key={resource.slug} resource={resource} />
        ))}
      </div>
    </section>
  );
}
