import { Avatar } from "@/components/workspace/avatar";
import { useAether } from "@/lib/store";
import { cn } from "@/lib/utils";
import { DEALS, evidenceForRef, money, person, type DealStage } from "@/lib/world";

const STAGES: { id: DealStage; label: string }[] = [
  { id: "discover", label: "Discover" },
  { id: "qualify", label: "Qualify" },
  { id: "proposal", label: "Proposal" },
  { id: "commit", label: "Commit" },
];

export function CrmView() {
  const dealId = useAether((s) => s.dealId);
  const setDeal = useAether((s) => s.setDeal);
  const openInsight = useAether((s) => s.openInsight);
  const acted = useAether((s) => s.acted);
  const dismissed = useAether((s) => s.dismissed);
  const deal = DEALS.find((d) => d.id === dealId) ?? DEALS[0];
  const owner = person(deal.ownerId);
  const hits = evidenceForRef("crm", deal.id).filter(
    (i) => !acted.includes(i.id) && !dismissed.includes(i.id),
  );
  const hit = hits[0];

  return (
    <div className="flex h-full min-h-0 flex-col lg:flex-row">
      <div className="min-h-0 flex-1 overflow-x-auto overflow-y-auto p-4">
        <div className="flex min-w-max gap-3 lg:min-w-0 lg:grid lg:grid-cols-4">
          {STAGES.map((stage) => {
            const items = DEALS.filter((d) => d.stage === stage.id);
            return (
              <section key={stage.id} className="w-64 shrink-0 lg:w-auto">
                <p className="mb-2 px-1 text-xs tracking-wide text-subtle">
                  {stage.label}
                  <span className="ml-2 font-mono tabular-nums">{items.length}</span>
                </p>
                <ul className="flex flex-col gap-2">
                  {items.map((d) => {
                    const lit = evidenceForRef("crm", d.id).some(
                      (i) => !acted.includes(i.id) && !dismissed.includes(i.id),
                    );
                    return (
                      <li key={d.id}>
                        <button
                          type="button"
                          onClick={() => setDeal(d.id)}
                          className={cn(
                            "w-full rounded-lg bg-surface p-3 text-left shadow-[var(--shadow-border)] transition-[box-shadow] duration-(--motion-quick) hover:shadow-[var(--shadow-border-hover)]",
                            d.id === deal.id && "shadow-[var(--shadow-border-hover)]",
                            lit && "border-l-2 border-accent",
                          )}
                        >
                          <p className="text-sm text-fg">{d.account}</p>
                          <p className="mt-1 font-mono text-xs tabular-nums text-muted">{money(d.amount)}</p>
                          <p className="mt-2 truncate text-xs text-subtle">{d.nextStep}</p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      <aside className="max-h-[45%] border-t border-border lg:max-h-none lg:w-96 lg:shrink-0 lg:border-t-0 lg:border-l">
        <div className="h-full overflow-y-auto p-5">
          <p className="text-xs tracking-wide text-subtle">Deal</p>
          <h2 className="mt-1 font-display text-2xl leading-snug">{deal.account}</h2>
          <p className="mt-1 text-sm text-muted">{deal.name}</p>
          <p className="mt-4 font-mono text-xl tabular-nums text-fg">{money(deal.amount)}</p>
          <dl className="mt-6 space-y-3 text-sm">
            <Row label="Stage" value={STAGES.find((s) => s.id === deal.stage)?.label ?? deal.stage} />
            <Row label="Close" value={deal.close} />
            <Row label="Health" value={deal.health === "slip" ? "Slip" : deal.health === "watch" ? "Watch" : "Steady"} />
            <Row label="Next" value={deal.nextStep} />
          </dl>
          <div className="mt-6 flex items-center gap-3">
            <Avatar personId={deal.ownerId} />
            <div>
              <p className="text-sm">{owner?.name}</p>
              <p className="text-xs text-muted">{owner?.role}</p>
            </div>
          </div>
          {hit ? (
            <button
              type="button"
              onClick={() => openInsight(hit.id)}
              className="mt-6 w-full rounded-lg bg-elevated p-4 text-left shadow-[var(--shadow-border)]"
            >
              <p className="font-display text-base italic text-fg">{hit.whisper}</p>
              <p className="mt-2 text-xs text-muted">Aether · {hit.confidence}% confidence</p>
            </button>
          ) : null}
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-subtle">{label}</dt>
      <dd className="max-w-64 text-right text-fg">{value}</dd>
    </div>
  );
}
