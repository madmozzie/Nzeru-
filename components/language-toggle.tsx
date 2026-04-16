"use client";

import { useRouter } from "next/navigation";

import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const router = useRouter();

  async function setLocale(nextLocale: Locale) {
    await fetch("/api/locale", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ locale: nextLocale }),
    });
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2" aria-label={label}>
      <div className="flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
        {(["pt", "en"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setLocale(item)}
            aria-pressed={locale === item}
            className={cn(
              "interactive-dark-active rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
              locale === item
                ? "bg-[var(--accent)] !text-white"
                : "text-[var(--muted)] hover:bg-[var(--accent)] hover:!text-white active:!text-white",
            )}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
