import type { Principle } from "@/lib/types";

export function PrincipleCard({
  principle,
  index,
  labels,
}: {
  principle: Principle;
  index: number;
  labels: {
    principle: string;
    whyItMatters: string;
  };
}) {
  return (
    <article className="card-base">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
        {labels.principle} {String(index).padStart(2, "0")}
      </p>
      <h3 className="mt-4 font-serif text-2xl text-[var(--ink)]">{principle.title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">
        {principle.description}
      </p>
      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
        <strong className="text-[var(--ink)]">{labels.whyItMatters}:</strong>{" "}
        {principle.whyItMatters}
      </p>
    </article>
  );
}
