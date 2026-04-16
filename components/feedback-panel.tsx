import { cn } from "@/lib/utils";

export function FeedbackPanel({
  tone = "info",
  title,
  body,
}: {
  tone?: "info" | "success" | "warning";
  title: string;
  body: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[1.25rem] border p-4",
        tone === "success" && "border-[#9cc9ba] bg-[#eef8f3]",
        tone === "warning" && "border-[#d8a29a] bg-[#fae9e5]",
        tone === "info" && "border-[var(--line)] bg-[var(--surface-soft)]",
      )}
    >
      <p className="text-sm font-semibold text-[var(--ink)]">{title}</p>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{body}</p>
    </div>
  );
}
