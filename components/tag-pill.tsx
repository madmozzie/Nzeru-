import { cn } from "@/lib/utils";

export function TagPill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "warm" | "danger";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em]",
        tone === "neutral" && "border-[var(--line)] text-[var(--muted)]",
        tone === "accent" &&
          "border-[rgba(31,103,86,0.16)] bg-[rgba(31,103,86,0.1)] text-[var(--accent-strong)]",
        tone === "warm" &&
          "border-[rgba(150,106,47,0.18)] bg-[rgba(150,106,47,0.12)] text-[var(--gold-strong)]",
        tone === "danger" &&
          "border-[rgba(165,73,62,0.18)] bg-[rgba(165,73,62,0.1)] text-[#8b473f]",
      )}
    >
      {children}
    </span>
  );
}
