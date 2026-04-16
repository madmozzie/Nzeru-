import { cn } from "@/lib/utils";

export function ToolRiskBox({
  title,
  body,
  items,
  tone = "warm",
}: {
  title: string;
  body?: string;
  items?: string[];
  tone?: "warm" | "danger";
}) {
  return (
    <div
      className={cn(
        "rounded-[1.75rem] border p-6",
        tone === "warm" &&
          "border-[rgba(150,106,47,0.18)] bg-[rgba(150,106,47,0.08)]",
        tone === "danger" &&
          "border-[rgba(165,73,62,0.18)] bg-[rgba(165,73,62,0.08)]",
      )}
    >
      <p className="eyebrow">{title}</p>
      {body ? (
        <p className="mt-4 text-base leading-7 text-[var(--muted)]">{body}</p>
      ) : null}
      {items?.length ? (
        <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--muted)]">
          {items.map((item) => (
            <li key={item} className="flex gap-3">
              <span
                className={cn(
                  "mt-2 h-2 w-2 rounded-full",
                  tone === "warm" ? "bg-[var(--gold-strong)]" : "bg-[#8b473f]",
                )}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
