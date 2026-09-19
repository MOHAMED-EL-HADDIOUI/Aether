import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SNOOZE_OPTIONS, useAether } from "@/lib/store";
import { cn } from "@/lib/utils";

/** "Later" with real durations — snoozed insights return when the time is up. */
export function SnoozeMenu({ insightId }: { insightId: string }) {
  const snooze = useAether((s) => s.snoozeInsight);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [open ]);

  return (
    <div ref={ref} className="relative">
      <Button
        variant="ghost"
        size="sm"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Later
      </Button>
      {open ? (
        <div
          role="menu"
          aria-label="Snooze for"
          className="absolute right-0 bottom-full z-10 mb-2 w-44 rounded-lg bg-elevated p-1 shadow-[var(--shadow-border),var(--shadow-lift)]"
        >
          {SNOOZE_OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              role="menuitem"
              onClick={() => {
                snooze(insightId, o.id);
                setOpen(false);
              }}
              className={cn(
                "w-full rounded-sm px-3 py-2 text-left text-sm text-muted hover:text-fg",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
