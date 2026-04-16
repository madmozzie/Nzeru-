export function ScoreBadge({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <div className="inline-flex rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--ink)]">
      {current}/{total} concluídos
    </div>
  );
}
