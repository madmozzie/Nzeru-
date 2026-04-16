import {
  curatedReferenceThemeDescriptions,
  curatedReferenceThemeLabels,
} from "@/data/resources";
import type { CuratedReference, CuratedReferenceTheme } from "@/lib/types";

import { CuratedReferenceCard } from "@/components/curated-reference-card";

export function CuratedReferenceSection({
  theme,
  references,
}: {
  theme: CuratedReferenceTheme;
  references: CuratedReference[];
}) {
  return (
    <section id={theme} className="scroll-mt-28 space-y-6">
      <div className="max-w-3xl">
        <p className="eyebrow">{curatedReferenceThemeLabels[theme]}</p>
        <h2 className="mt-4 font-serif text-3xl text-[var(--ink)] md:text-4xl">
          {curatedReferenceThemeLabels[theme]}
        </h2>
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">
          {curatedReferenceThemeDescriptions[theme]}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {references.map((reference) => (
          <CuratedReferenceCard key={reference.slug} reference={reference} />
        ))}
      </div>
    </section>
  );
}
