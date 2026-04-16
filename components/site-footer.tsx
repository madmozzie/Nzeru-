import Link from "next/link";

export function SiteFooter({
  copy,
}: {
  copy: {
    footerTagline: string;
    footerDescription: string;
    footerStart: string;
    footerPractice: string;
    footerIntegrity: string;
    institutionalLabel: string;
    guidesToolsLabel: string;
    toolsLibraryLabel: string;
    libraryLabel: string;
    aboutLabel: string;
    nav: readonly { href: string; label: string }[];
  };
}) {
  const toolkits = copy.nav.find((item) => item.href === "/toolkits");
  const lab = copy.nav.find((item) => item.href === "/practice-lab");
  const integrity = copy.nav.find((item) => item.href === "/integridade");
  const home = copy.nav.find((item) => item.href === "/");
  const library = copy.nav.find((item) => item.href === "/biblioteca");

  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:px-8 lg:grid-cols-[1.25fr_repeat(3,0.8fr)]">
        <div>
          <p className="eyebrow">Nzeru</p>
          <h2 className="mt-4 font-serif text-3xl text-[var(--ink)]">
            {copy.footerTagline}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-[var(--muted)]">
            {copy.footerDescription}
          </p>
        </div>
        <div>
          <p className="footer-heading">{copy.footerStart}</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--muted)]">
            {home ? <Link href={home.href}>{home.label}</Link> : null}
            {toolkits ? <Link href={toolkits.href}>{copy.guidesToolsLabel}</Link> : null}
            {library ? <Link href={library.href}>{copy.libraryLabel}</Link> : null}
          </div>
        </div>
        <div>
          <p className="footer-heading">{copy.footerPractice}</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--muted)]">
            {lab ? <Link href={lab.href}>{lab.label}</Link> : null}
            <Link href="/ferramentas">{copy.toolsLibraryLabel}</Link>
            {toolkits ? <Link href={toolkits.href}>{copy.guidesToolsLabel}</Link> : null}
          </div>
        </div>
        <div>
          <p className="footer-heading">{copy.footerIntegrity}</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--muted)]">
            {integrity ? <Link href={integrity.href}>{integrity.label}</Link> : null}
            <Link href="/institucional">{copy.institutionalLabel}</Link>
            <Link href="/sobre">{copy.aboutLabel}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
