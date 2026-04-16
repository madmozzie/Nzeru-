export function ProgressFlow({
  items,
}: {
  items: readonly { title: string; description: string }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => (
        <article key={item.title} className="card-base">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--gold-strong)]">
            Etapa {index + 1}
          </p>
          <h3 className="mt-4 font-serif text-2xl text-[var(--ink)]">{item.title}</h3>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
