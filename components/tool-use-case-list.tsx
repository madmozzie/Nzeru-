import { cn } from "@/lib/utils";

export function ToolUseCaseList({
  title,
  items,
  tone = "accent",
}: {
  title: string;
  items: string[];
  tone?: "accent" | "warm";
}) {
  return (
    <div className="card-base">
      <p className="eyebrow">{title}</p>
      <ul className="mt-5 space-y-3 text-base leading-7 text-[var(--muted)]">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              className={cn(
                "mt-2 h-2.5 w-2.5 rounded-full",
                tone === "accent" ? "bg-[var(--accent)]" : "bg-[var(--gold-strong)]",
              )}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
