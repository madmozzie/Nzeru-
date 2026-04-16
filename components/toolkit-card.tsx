import Link from "next/link";

import type { Locale } from "@/lib/i18n";
import { getAudienceLabel, getToolkitCategoryLabel } from "@/data/toolkits";
import type { Toolkit } from "@/lib/types";

export function ToolkitCard({
  toolkit,
  featuredLabel,
  locale,
  openLabel,
}: {
  toolkit: Toolkit;
  featuredLabel?: string;
  locale: Locale;
  openLabel: string;
}) {
  return (
    <Link
      href={`/toolkits/${toolkit.slug}`}
      className="card-base group block h-full transition hover:-translate-y-1"
    >
      <div className="flex flex-wrap gap-2">
        <span className="pill pill-accent">
          {getToolkitCategoryLabel(locale, toolkit.category)}
        </span>
        <span className="pill">{toolkit.level}</span>
        {featuredLabel ? <span className="pill pill-warm">{featuredLabel}</span> : null}
      </div>
      <h3 className="mt-5 font-serif text-2xl text-[var(--ink)]">{toolkit.title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">
        {toolkit.shortDescription}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {toolkit.audience.map((item) => (
          <span
            key={item}
            className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]"
          >
            {getAudienceLabel(locale, item)}
          </span>
        ))}
      </div>
      <p className="mt-6 text-sm font-semibold text-[var(--accent-strong)]">
        {openLabel}
      </p>
    </Link>
  );
}
