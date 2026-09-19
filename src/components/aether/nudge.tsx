import { Button } from "@/components/ui/button";
import { Confidence, KindMark } from "@/components/aether/mark";
import { useAether, usePrimaryInsight } from "@/lib/store";

export function Nudge({ visible }: { visible: boolean }) {
  const insight = usePrimaryInsight();
  const openInsight = useAether((s) => s.openInsight);
  const snoozeInsight = useAether((s) => s.snoozeInsight);
  const openInsightId = useAether((s) => s.openInsightId);

  if (!insight || !visible || openInsightId) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-14 z-40 flex justify-center px-3 md:top-16 md:justify-end md:pr-6">
      <div className="nudge-in pointer-events-auto w-full max-w-lg rounded-xl bg-surface p-3 shadow-[var(--shadow-border),var(--shadow-lift)] md:p-4">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <KindMark kind={insight.kind} />
              <Confidence value={insight.confidence} size={22} />
            </div>
            <p className="mt-2 font-display text-lg leading-snug text-fg">{insight.whisper}</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap justify-end gap-1">
          <Button variant="ghost" size="sm" onClick={() => snoozeInsight(insight.id)}>
            Later
          </Button>
          <Button variant="inverse" size="sm" onClick={() => openInsight(insight.id)}>
            Consider
          </Button>
        </div>
      </div>
    </div>
  );
}
