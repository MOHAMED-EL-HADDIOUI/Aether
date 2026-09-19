import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useAether } from "@/lib/store";
import { cn } from "@/lib/utils";

export function PrivacyPanel() {
  const open = useAether((s) => s.privacyOpen);
  const setOpen = useAether((s) => s.setPrivacyOpen);
  const share = useAether((s) => s.shareGradients);
  const setShare = useAether((s) => s.setShareGradients);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-bg/60"
        aria-label="Close privacy"
        onClick={() => setOpen(false)}
      />
      <div className="panel-in relative m-3 w-full max-w-md rounded-2xl bg-surface p-6 shadow-[var(--shadow-border),var(--shadow-lift)]">
        <p className="text-xs tracking-wide text-subtle">Federated, on purpose</p>
        <h2 className="mt-2 font-display text-2xl leading-snug">
          Gradients move. Messages do not.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Each Palisade team trains a local model on its own chat, mail, pipeline, and board. Only
          weight shards leave the device. Aether never stores a sentence in a shared brain.
        </p>

        <div className="mx-auto my-8 grid size-52 grid-cols-3 grid-rows-3 place-items-center">
          <span />
          <Node label="Sales" on={share} />
          <span />
          <Node label="Legal" on={share} />
          <span className="relative flex size-12 items-center justify-center">
            <span className="absolute size-10 rounded-full shadow-[var(--shadow-border)]" />
            <span className="aether-breathe relative size-2 rounded-full bg-accent" />
          </span>
          <Node label="Eng" on={share} />
          <span />
          <Node label="Success" on={share} />
          <span />
        </div>

        <button
          type="button"
          onClick={() => setShare(!share)}
          className="flex h-14 w-full items-center justify-between gap-4 rounded-lg bg-elevated px-4 text-left"
          aria-pressed={share}
        >
          <span className="text-sm text-fg">Share gradients across Palisade teams</span>
          <span
            className={cn(
              "relative h-6 w-10 shrink-0 rounded-full transition-colors duration-(--motion-quick)",
              share ? "bg-accent" : "bg-subtle",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 size-5 rounded-full bg-bg transition-transform duration-(--motion-quick) ease-(--ease-out)",
                share ? "translate-x-4" : "translate-x-0.5",
              )}
            />
          </span>
        </button>
        <p className="mt-3 text-xs leading-relaxed text-subtle">
          {share
            ? "Sales can teach engineering that a deal is at risk without forwarding the thread."
            : "Aether will only use signals from the tool you are in."}
        </p>
        <div className="mt-6 flex justify-end">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}

function Node({ label, on }: { label: string; on: boolean }) {
  return (
    <span className="flex flex-col items-center gap-1">
      <span
        className={cn("size-2.5 rounded-full", on ? "bg-accent aether-breathe" : "bg-subtle")}
      />
      <span className="text-xs text-muted">{label}</span>
    </span>
  );
}
