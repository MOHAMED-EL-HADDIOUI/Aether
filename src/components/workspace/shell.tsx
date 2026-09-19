import { useEffect, useState } from "react";
import {
  Kanban,
  LineChart,
  Mail,
  MessageSquare,
  Search,
  Shield,
  SlidersHorizontal,
} from "lucide-react";
import { InsightPanel } from "@/components/aether/insight-panel";
import { Intro } from "@/components/aether/intro";
import { Nudge } from "@/components/aether/nudge";
import { PrivacyPanel } from "@/components/aether/privacy";
import { Button } from "@/components/ui/button";
import { BoardView } from "@/components/workspace/board";
import { ChatView } from "@/components/workspace/chat";
import { CommandPalette } from "@/components/workspace/command-palette";
import { CrmView } from "@/components/workspace/crm";
import { MailView } from "@/components/workspace/mail";
import { useAether, usePrimaryInsight } from "@/lib/store";
import { cn } from "@/lib/utils";
import { SENSITIVITY_COPY, TOOLS, YOU, type Sensitivity, type ToolId } from "@/lib/world";

const ICONS: Record<ToolId, typeof Mail> = {
  chat: MessageSquare,
  mail: Mail,
  crm: LineChart,
  board: Kanban,
};

export function Shell() {
  const hydrated = useAether((s) => s.hydrated);
  const entered = useAether((s) => s.entered);
  const setHydrated = useAether((s) => s.setHydrated);
  const toast = useAether((s) => s.toast);
  const setToast = useAether((s) => s.setToast);

  useEffect(() => {
    let alive = true;
    const finish = () => {
      if (alive) setHydrated();
    };
    const unsub = useAether.persist.onFinishHydration(finish);
    void Promise.resolve(useAether.persist.rehydrate()).then(finish);
    return () => {
      alive = false;
      unsub();
    };
  }, [setHydrated]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast, setToast]);

  if (!hydrated) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center bg-bg px-6 text-center">
        <h1 className="font-display text-3xl text-fg">Aether</h1>
        <p className="mt-4 max-w-sm text-base text-muted">
          It sits across Palisade’s tools. It appears only when a decision, a risk, or an opening is
          actually worth the interruption.
        </p>
      </main>
    );
  }

  if (!entered) return <Intro />;

  return (
    <>
      <Workspace />
      {toast ? (
        <div className="nudge-in pointer-events-none fixed top-4 left-1/2 z-70 -translate-x-1/2 rounded-full bg-elevated px-4 py-2 text-sm text-fg shadow-[var(--shadow-border)]">
          {toast}
        </div>
      ) : null}
    </>
  );
}

function Workspace() {
  const tool = useAether((s) => s.tool);
  const setTool = useAether((s) => s.setTool);
  const primary = usePrimaryInsight();
  const primaryId = primary?.id;
  const [nudgeOn, setNudgeOn] = useState(false);

  useEffect(() => {
    if (!primaryId) {
      setNudgeOn(false);
      return;
    }
    setNudgeOn(false);
    const t = window.setTimeout(() => setNudgeOn(true), 1400);
    return () => window.clearTimeout(t);
  }, [primaryId]);

  return (
    <div className="flex min-h-dvh bg-bg text-fg">
      <aside className="hidden w-52 shrink-0 flex-col border-r border-border md:flex">
        <div className="px-5 py-5">
          <p className="text-xs tracking-wide text-subtle">Palisade</p>
          <p className="mt-1 font-display text-xl">Workspace</p>
        </div>
        <nav className="flex flex-col gap-1 px-2">
          {TOOLS.map((t) => (
            <ToolButton
              key={t.id}
              id={t.id}
              label={t.label}
              active={tool === t.id}
              onClick={() => setTool(t.id)}
            />
          ))}
        </nav>
        <div className="mt-auto px-3 py-4">
          <OrbMenu />
          <p className="mt-3 px-2 text-xs text-subtle">
            {YOU.name}
            <span className="block">{YOU.role}</span>
          </p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col pb-16 md:pb-0">
        <header className="flex h-12 items-center justify-between gap-3 border-b border-border px-4">
          <div className="min-w-0">
            <p className="truncate text-sm text-fg">{TOOLS.find((t) => t.id === tool)?.label}</p>
            <p className="truncate text-xs text-subtle">Avery Kim · Palisade</p>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label="Commands (Ctrl K)"
              onClick={() => useAether.getState().setPaletteOpen(true)}
            >
              <Search />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label="Privacy"
              onClick={() => useAether.getState().setPrivacyOpen(true)}
            >
              <Shield />
            </Button>
            <div className="md:hidden">
              <OrbMenu compact />
            </div>
          </div>
        </header>
        <main className="min-h-0 flex-1">
          {tool === "chat" ? <ChatView /> : null}
          {tool === "mail" ? <MailView /> : null}
          {tool === "crm" ? <CrmView /> : null}
          {tool === "board" ? <BoardView /> : null}
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-border bg-bg md:hidden">
        {TOOLS.map((t) => (
          <ToolButton
            key={t.id}
            id={t.id}
            label={t.label}
            active={tool === t.id}
            onClick={() => setTool(t.id)}
            compact
          />
        ))}
      </nav>

      <Nudge visible={nudgeOn} />
      <InsightPanel />
      <PrivacyPanel />
      <CommandPalette />
    </div>
  );
}

function ToolButton({
  id,
  label,
  active,
  onClick,
  compact,
}: {
  id: ToolId;
  label: string;
  active: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  const Icon = ICONS[id];
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-md text-sm",
        compact ? "h-14 min-w-14 flex-col justify-center gap-1 px-2 text-xs" : "h-11 px-3",
        active ? "bg-elevated text-fg" : "text-muted hover:text-fg",
      )}
    >
      <Icon className="size-4" />
      <span>{label}</span>
    </button>
  );
}

function OrbMenu({ compact }: { compact?: boolean }) {
  const settingsOpen = useAether((s) => s.settingsOpen);
  const setSettingsOpen = useAether((s) => s.setSettingsOpen);
  const sensitivity = useAether((s) => s.sensitivity);
  const setSensitivity = useAether((s) => s.setSensitivity);
  const resetDemo = useAether((s) => s.resetDemo);
  const primary = usePrimaryInsight();
  const openInsight = useAether((s) => s.openInsight);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setSettingsOpen(!settingsOpen)}
        className={cn(
          "flex items-center gap-3 rounded-md px-2",
          compact ? "size-11 justify-center" : "h-11 w-full",
        )}
        aria-label="Aether settings"
      >
        <span className="relative flex size-3 items-center justify-center">
          {primary ? <span className="aether-ring absolute size-3 rounded-full bg-accent" /> : null}
          <span className="aether-breathe relative size-1.5 rounded-full bg-accent" />
        </span>
        {compact ? null : <span className="text-sm text-muted">Aether</span>}
      </button>
      {settingsOpen ? (
        <div
          className={cn(
            "absolute z-40 w-64 rounded-xl bg-elevated p-4 shadow-[var(--shadow-border),var(--shadow-lift)]",
            compact ? "top-12 right-0" : "bottom-14 left-0",
          )}
        >
          <div className="flex items-center gap-2 text-xs tracking-wide text-subtle">
            <SlidersHorizontal className="size-3.5" />
            Sensitivity
          </div>
          <div className="mt-3 flex flex-col gap-1">
            {(["quiet", "balanced", "alert"] as Sensitivity[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSensitivity(s)}
                className={cn(
                  "rounded-md px-3 py-2 text-left",
                  sensitivity === s ? "bg-surface text-fg" : "text-muted hover:text-fg",
                )}
              >
                <span className="block text-sm capitalize">{s}</span>
                <span className="block text-xs text-subtle">{SENSITIVITY_COPY[s]}</span>
              </button>
            ))}
          </div>
          {primary ? (
            <Button
              className="mt-3 w-full"
              size="sm"
              variant="outline"
              onClick={() => {
                setSettingsOpen(false);
                openInsight(primary.id);
              }}
            >
              Open current signal
            </Button>
          ) : (
            <p className="mt-3 text-xs text-subtle">Nothing worth interrupting.</p>
          )}
          <Button className="mt-2 w-full" size="sm" variant="ghost" onClick={resetDemo}>
            Reset Palisade
          </Button>
        </div>
      ) : null}
    </div>
  );
}
