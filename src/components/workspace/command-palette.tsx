import { useEffect } from "react";
import { Command } from "cmdk";
import { useAether } from "@/lib/store";
import { eligibleInsights } from "@/lib/store";
import { SENSITIVITY_COPY, TOOLS } from "@/lib/world";
import type { Sensitivity } from "@/lib/world";

const SENSITIVITIES: Sensitivity[] = ["quiet", "balanced", "alert"];

/**
 * Cmd/Ctrl+K palette over the static demo world: navigation, insights,
 * sensitivity, reset. No backend — every command is local state.
 */
export function CommandPalette() {
  const open = useAether((s) => s.paletteOpen);
  const setOpen = useAether((s) => s.setPaletteOpen);
  const setTool = useAether((s) => s.setTool);
  const openInsight = useAether((s) => s.openInsight);
  const setSensitivity = useAether((s) => s.setSensitivity);
  const resetDemo = useAether((s) => s.resetDemo);
  const tool = useAether((s) => s.tool);
  const sensitivity = useAether((s) => s.sensitivity);
  const dismissed = useAether((s) => s.dismissed);
  const snoozed = useAether((s) => s.snoozed);
  const acted = useAether((s) => s.acted);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const run = (fn: () => void) => () => {
    setOpen(false);
    fn();
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Palisade command palette"
      className="fixed top-[15dvh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-xl bg-elevated shadow-[var(--shadow-border),var(--shadow-lift)]"
      overlayClassName="fixed inset-0 z-50 bg-bg/60"
    >
      <Command.Input
        placeholder="Go, open, tune, reset…"
        className="w-full border-b border-border bg-transparent px-4 py-3 text-sm text-fg placeholder:text-subtle focus:outline-none"
      />
      <Command.List className="max-h-80 overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-center text-sm text-muted">
          Nothing matches.
        </Command.Empty>
        <Command.Group heading="Go to" className="px-2 py-1 text-xs text-subtle">
          {TOOLS.map((t) => (
            <PaletteItem
              key={t.id}
              onSelect={run(() => setTool(t.id))}
              label={t.label}
              hint={tool === t.id ? "current" : undefined}
            />
          ))}
        </Command.Group>
        <Command.Group heading="Signals" className="px-2 py-1 text-xs text-subtle">
          {eligibleInsights("alert", dismissed, snoozed, acted).map((i) => (
            <PaletteItem key={i.id} onSelect={run(() => openInsight(i.id))} label={i.whisper} />
          ))}
        </Command.Group>
        <Command.Group heading="Sensitivity" className="px-2 py-1 text-xs text-subtle">
          {SENSITIVITIES.map((s) => (
            <PaletteItem
              key={s}
              onSelect={run(() => setSensitivity(s))}
              label={`${s[0].toUpperCase()}${s.slice(1)} — ${SENSITIVITY_COPY[s]}`}
              hint={sensitivity === s ? "on" : undefined}
            />
          ))}
        </Command.Group>
        <Command.Group heading="Demo" className="px-2 py-1 text-xs text-subtle">
          <PaletteItem onSelect={run(resetDemo)} label="Reset Palisade" />
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}

function PaletteItem({
  onSelect,
  label,
  hint,
}: {
  onSelect: () => void;
  label: string;
  hint?: string;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center justify-between gap-3 rounded-sm px-3 py-2 text-sm text-fg aria-selected:bg-surface"
    >
      <span className="truncate">{label}</span>
      {hint ? <span className="shrink-0 text-xs text-subtle">{hint}</span> : null}
    </Command.Item>
  );
}
