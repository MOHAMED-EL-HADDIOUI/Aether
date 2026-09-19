import { cn } from "@/lib/utils";
import { person } from "@/lib/world";

export function Avatar({
  personId,
  size = "md",
}: {
  personId: string;
  size?: "sm" | "md";
}) {
  const p = person(personId);
  if (!p) return null;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-elevated text-muted",
        size === "sm" ? "size-7 text-xs" : "size-9 text-xs",
      )}
      aria-hidden
    >
      {p.initials}
    </span>
  );
}
