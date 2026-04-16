export function ReflectionBox({ text }: { text: string }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-soft)] p-5">
      <p className="eyebrow">Para refletir</p>
      <p className="mt-3 text-base leading-7 text-[var(--ink)]">{text}</p>
    </div>
  );
}
