// Client-safe locale primitives. Server-only helpers live in lib/i18n.ts.
export type Locale = "pt" | "en";

export const LOCALE_COOKIE = "nzeru-lang";
export const LOCALE_STORAGE_KEY = "nzeru-lang";

export function normaliseLocale(value: string | null | undefined): Locale {
  return value === "en" ? "en" : "pt";
}

/** Pick the localised value from a `{ pt, en }` pair. */
export function t<T>(locale: Locale, value: { pt: T; en: T }): T {
  return value[locale];
}

export type Localised<T = string> = { pt: T; en: T };
