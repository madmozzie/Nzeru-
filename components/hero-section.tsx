import Link from "next/link";

import { cn } from "@/lib/utils";

type HeroAction = {
  href: string;
  label: string;
  tone?: "primary" | "secondary";
};

type HeroSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: readonly HeroAction[];
  aside?: React.ReactNode;
};

export function HeroSection({
  eyebrow,
  title,
  description,
  actions,
  aside,
}: HeroSectionProps) {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:px-8 md:py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.8fr)]">
      <div className="rounded-[2rem] border border-[var(--line)] bg-[radial-gradient(circle_at_top_left,rgba(31,103,86,0.15),transparent_42%),linear-gradient(180deg,#fffdf8_0%,#f3ede1_100%)] p-8 shadow-[var(--shadow-soft)] md:p-12">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="mt-4 max-w-5xl text-balance font-serif text-4xl leading-none text-[var(--ink)] md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)] md:text-xl">
          {description}
        </p>
        {actions?.length ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {actions.map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className={cn(
                  "hover:-translate-y-0.5",
                  action.tone === "secondary"
                    ? "button-secondary"
                    : "button-primary",
                )}
              >
                {action.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
      <div className="rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-soft)] md:p-8">
        {aside}
      </div>
    </section>
  );
}
