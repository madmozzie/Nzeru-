import type { Role } from "@/lib/types";

export function RoleCard({
  role,
  needsLabel,
}: {
  role: Role;
  needsLabel: string;
}) {
  return (
    <article className="card-base">
      <p className="eyebrow">{role.label}</p>
      <h3 className="mt-4 font-serif text-2xl text-[var(--ink)]">{role.title}</h3>
      <p className="mt-4 text-base leading-7 text-[var(--muted)]">
        {role.description}
      </p>
      <div className="mt-6">
        <p className="text-sm font-semibold text-[var(--ink)]">{needsLabel}</p>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-[var(--muted)]">
          {role.primaryNeeds.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
