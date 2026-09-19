import { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Confidence, KindMark } from "@/components/aether/mark";
import { ScenarioBlock } from "@/components/aether/scenario";
import { SnoozeMenu } from "@/components/aether/snooze-menu";
import { useAether } from "@/lib/store";
import { MESSAGES, evidenceContext, insightById } from "@/lib/world";

export function InsightPanel() {
  const id = useAether((s) => s.openInsightId);
  const close = useAether((s) => s.closeInsight);
  const dismiss = useAether((s) => s.dismissInsight);
  const act = useAether((s) => s.actOnInsight);
  const setTool = useAether((s) => s.setTool);
  const setChannel = useAether((s) => s.setChannel);
  const setMail = useAether((s) => s.setMail);
  const setDeal = useAether((s) => s.setDeal);
  const setIssue = useAether((s) => s.setIssue);

  useEffect(() => {
    if (!id) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [id, close]);

  if (!id) return null;
  const insight = insightById(id);
  if (!insight) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-stretch md:justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-bg/50"
        aria-label="Close insight"
        onClick={close}
      />
      <aside className="panel-in relative flex max-h-dvh w-full max-w-md flex-col rounded-t-3xl bg-surface shadow-[var(--shadow-border),var(--shadow-lift)] md:h-full md:max-h-none md:rounded-none">
        <header className="flex items-start justify-between gap-3 px-5 pt-5 pb-3">
          <div>
            <KindMark kind={insight.kind} />
            <h2 className="mt-3 font-display text-2xl leading-snug text-fg">{insight.headline}</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-11 shrink-0"
            onClick={close}
            aria-label="Close"
          >
            <X />
          </Button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-8">
          <Confidence value={insight.confidence} />
          <p className="mt-4 text-sm leading-relaxed text-muted">{insight.body}</p>
          <p className="mt-4 text-sm leading-relaxed text-fg">{insight.recommendation}</p>

          <p className="mt-8 text-xs tracking-wide text-subtle">Evidence, in place</p>
          <ul className="mt-3 flex flex-col gap-2">
            {insight.evidence.map((e) => (
              <li key={`${e.tool}-${e.refId}`}>
                <button
                  type="button"
                  className="w-full rounded-lg bg-elevated px-3 py-3 text-left shadow-[var(--shadow-border)]"
                  onClick={() => {
                    if (e.tool === "chat") setChannel(channelFromMessage(e.refId));
                    if (e.tool === "mail") setMail(e.refId);
                    if (e.tool === "crm") setDeal(e.refId);
                    if (e.tool === "board") setIssue(e.refId);
                    setTool(e.tool);
                    close();
                  }}
                >
                  <p className="text-xs text-subtle">{e.label}</p>
                  <p className="mt-1 text-sm text-fg">{e.quote}</p>
                  {evidenceContext(e) ? (
                    <p className="mt-1 font-mono text-xs text-subtle">{evidenceContext(e)}</p>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>

          <ScenarioBlock insight={insight} />

          <div className="mt-8 flex flex-wrap gap-2">
            <Button variant="inverse" onClick={() => act(insight.id)}>
              {insight.action.label}
            </Button>
            <SnoozeMenu insightId={insight.id} />
            <Button variant="ghost" onClick={() => dismiss(insight.id)}>
              Quiet
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function channelFromMessage(messageId: string) {
  return MESSAGES.find((m) => m.id === messageId)?.channelId ?? "northstar";
}
