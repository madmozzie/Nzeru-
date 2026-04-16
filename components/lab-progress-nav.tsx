export function LabProgressNav({
  items,
}: {
  items: readonly { id: string; title: string }[];
}) {
  return (
    <nav
      aria-label="Navegação dos exercícios do laboratório"
      className="sticky top-20 hidden rounded-[1.5rem] border border-[var(--line)] bg-[rgba(255,253,248,0.92)] p-3 backdrop-blur lg:block"
    >
      <div className="flex flex-col gap-2">
        {items.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="rounded-xl px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-[var(--surface-soft)] hover:text-[var(--ink)]"
          >
            {index + 1}. {item.title}
          </a>
        ))}
      </div>
    </nav>
  );
}
