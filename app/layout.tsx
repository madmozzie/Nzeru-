import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getLocale, shellCopy } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Nzeru",
    template: "%s | Nzeru",
  },
  description:
    "Plataforma académica de IA para aprender, usar, verificar e governar IA com responsabilidade.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const copy = shellCopy[locale];

  return (
    <html lang={locale} className="h-full scroll-smooth" data-scroll-behavior="smooth">
      <body className="min-h-full bg-[var(--background)] text-[var(--ink)] antialiased">
        <div className="relative min-h-screen overflow-x-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top_left,rgba(31,103,86,0.15),transparent_34%),radial-gradient(circle_at_top_right,rgba(173,132,64,0.14),transparent_26%)]" />
          <SiteHeader
            locale={locale}
            navigation={copy.nav}
            platformLabel={copy.platformLabel}
            menuLabel={copy.menu}
            languageLabel={copy.langLabel}
          />
          <main className="relative z-10">{children}</main>
          <SiteFooter copy={copy} />
        </div>
      </body>
    </html>
  );
}
