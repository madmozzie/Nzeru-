import Link from "next/link";

export function EmptyState({
  title,
  description,
  ctaHref,
  ctaLabel,
}: {
  title: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <div className="rounded-[2rem] border border-dashed border-[var(--line-strong)] bg-[var(--surface)] p-10 text-center shadow-[var(--shadow-soft)]">
      <h3 className="font-serif text-3xl text-[var(--ink)]">{title}</h3>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">
        {description}
      </p>
      <Link
        href={ctaHref}
        className="button-primary mt-6"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
