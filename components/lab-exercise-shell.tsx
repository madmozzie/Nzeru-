export function LabExerciseShell({
  id,
  eyebrow,
  title,
  goal,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  goal: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="card-base scroll-mt-28">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-3xl text-[var(--ink)]">{title}</h2>
      <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--muted)]">{goal}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}
