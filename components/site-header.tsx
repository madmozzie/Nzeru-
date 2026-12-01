"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LanguageToggle } from "@/components/language-toggle";
import type { Locale } from "@/lib/locale";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({
  locale,
  navigation,
  platformLabel,
  menuLabel,
  languageLabel,
  mainNavLabel,
}: {
  locale: Locale;
  navigation: readonly { href: string; label: string }[];
  platformLabel: string;
  menuLabel: string;
  languageLabel: string;
  mainNavLabel: string;
}) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[rgba(248,245,239,0.92)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)] font-serif text-lg font-semibold text-[var(--ink)]">
            N
          </div>
          <div>
            <p className="font-serif text-2xl text-[var(--ink)]">Nzeru</p>
            <p className="text-sm text-[var(--muted)]">{platformLabel}</p>
          </div>
        </Link>

        <nav className="hidden flex-wrap items-center gap-2 lg:flex" aria-label={mainNavLabel}>
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "nav-pill interactive-dark-active focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
                isActive(pathname, item.href)
                  ? "nav-pill-active"
                  : "nav-pill-inactive",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <LanguageToggle locale={locale} label={languageLabel} />
        </div>

        <details className="relative lg:hidden">
          <summary className="interactive-dark-active list-none rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] active:!text-white">
            {menuLabel}
          </summary>
          <nav aria-label={mainNavLabel} className="absolute right-0 top-14 w-72 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface)] p-3 shadow-[var(--shadow-soft)]">
            <div className="mb-3 px-1">
              <LanguageToggle locale={locale} label={languageLabel} />
            </div>
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={cn(
                    "interactive-dark-active rounded-2xl px-4 py-3 text-sm font-medium transition",
                    isActive(pathname, item.href)
                      ? "bg-[var(--accent)] !text-white"
                      : "text-[var(--muted)] hover:bg-[var(--accent)] hover:!text-white active:!text-white",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
