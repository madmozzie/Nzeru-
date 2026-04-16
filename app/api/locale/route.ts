import { NextResponse } from "next/server";

import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

export async function POST(request: Request) {
  const body = (await request.json()) as { locale?: Locale };
  const locale = body.locale === "en" ? "en" : "pt";

  const response = NextResponse.json({ ok: true, locale });
  response.cookies.set(LOCALE_COOKIE, locale, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });

  return response;
}
