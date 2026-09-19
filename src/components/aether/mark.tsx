import { cn } from "@/lib/utils";
import type { InsightKind } from "@/lib/world";

export function KindMark({ kind, className }: { kind: InsightKind; className?: string }) {
  const label = kind === "risk" ? "Risk" : kind === "decision" ? "Decision" : "Opportunity";
  return (
    <span className={cn("inline-flex items-center gap-2 text-xs tracking-wide text-muted", className)}>
      <span
        className={cn(
          "inline-block size-1.5 bg-accent",
          kind === "risk" && "rounded-none",
          kind === "decision" && "rotate-45",
          kind === "opportunity" && "rounded-full",
        )}
      />
      {label}
    </span>
  );
}

export function Confidence({ value, size = 28 }: { value: number; size?: number }) {
  const r = (size - 4) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - value / 100);
  return (
    <span className="inline-flex items-center gap-2 text-muted">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-border"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-accent"
        />
      </svg>
      <span className="font-mono text-xs tabular-nums text-fg">{value}%</span>
    </span>
  );
}
