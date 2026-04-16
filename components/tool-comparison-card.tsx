import Link from "next/link";

export function ToolComparisonCard({
  title,
  description,
  whenToChoose,
  watchFor,
  href,
}: {
  title: string;
  description: string;
  whenToChoose: string;
  watchFor: string;
  href: string;
}) {
  return (
    <article className="card-base h-full">
      <p className="eyebrow">Comparação rápida</p>
      <h3 className="mt-4 font-serif text-2xl text-[var(--ink)]">{title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">{description}</p>
      <p className="mt-5 text-sm leading-6 text-[var(--muted)]">
        <strong className="text-[var(--ink)]">Escolha quando:</strong> {whenToChoose}
      </p>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
        <strong className="text-[var(--ink)]">Vigie:</strong> {watchFor}
      </p>
      <Link
        href={href}
        className="mt-6 inline-flex text-sm font-semibold text-[var(--accent-strong)]"
      >
        Abrir comparação
      </Link>
    </article>
  );
}
