import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getLocale, shellCopy } from "@/lib/i18n";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: {
      default: "Nzeru",
      template: "%s | Nzeru",
    },
    description:
      locale === "en"
        ? "Academic AI platform to learn, use, verify, and govern AI responsibly in higher education."
        : "Plataforma académica de IA para aprender, usar, verificar e governar IA com responsabilidade no ensino superior.",
  };
}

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
        <a href="#conteudo" className="skip-link">
          {copy.skipLink}
        </a>
        <div className="relative min-h-screen overflow-x-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(circle_at_top_left,rgba(31,103,86,0.15),transparent_34%),radial-gradient(circle_at_top_right,rgba(173,132,64,0.14),transparent_26%)]" />
          <SiteHeader
            locale={locale}
            navigation={copy.nav}
            platformLabel={copy.platformLabel}
            menuLabel={copy.menu}
            languageLabel={copy.langLabel}
            mainNavLabel={copy.mainNavLabel}
          />
          <main id="conteudo" tabIndex={-1} className="relative z-10 focus:outline-none">{children}</main>
          <SiteFooter copy={copy} />
        </div>
      </body>
    </html>
  );
}
