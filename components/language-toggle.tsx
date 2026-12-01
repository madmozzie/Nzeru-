"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { LOCALE_COOKIE, type Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

const options: Array<{ value: Locale; short: string; name: string }> = [
  { value: "pt", short: "PT", name: "Português" },
  { value: "en", short: "EN", name: "English" },
];

export function LanguageToggle({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  async function setLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;

    // Write the cookie client-side first so the choice survives even if the
    // API call fails; the API call refreshes it with a long max-age.
    document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = nextLocale;

    try {
      await fetch("/api/locale", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale: nextLocale }),
      });
    } catch {
      // Cookie already set above; the refresh below still re-renders.
    }

    startTransition(() => router.refresh());
  }

  return (
    <div role="group" aria-label={label} aria-busy={pending} className="flex items-center gap-2">
      <div className="flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
        {options.map((item) => (
          <button
            key={item.value}
            type="button"
            lang={item.value}
            onClick={() => setLocale(item.value)}
            aria-pressed={locale === item.value}
            aria-label={item.name}
            className={cn(
              "interactive-dark-active rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition",
              locale === item.value
                ? "bg-[var(--accent)] !text-white"
                : "text-[var(--muted)] hover:bg-[var(--accent)] hover:!text-white active:!text-white",
            )}
          >
            {item.short}
          </button>
        ))}
      </div>
    </div>
  );
}
