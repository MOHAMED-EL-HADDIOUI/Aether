import { Avatar } from "@/components/workspace/avatar";
import { useAether } from "@/lib/store";
import { cn } from "@/lib/utils";
import { ISSUES, evidenceForRef, person, type BoardColumn } from "@/lib/world";

const COLUMNS: { id: BoardColumn; label: string }[] = [
  { id: "backlog", label: "Backlog" },
  { id: "doing", label: "In progress" },
  { id: "review", label: "Review" },
  { id: "done", label: "Done" },
];

export function BoardView() {
  const issueId = useAether((s) => s.issueId);
  const setIssue = useAether((s) => s.setIssue);
  const openInsight = useAether((s) => s.openInsight);
  const acted = useAether((s) => s.acted);
  const dismissed = useAether((s) => s.dismissed);
  const issue = ISSUES.find((i) => i.id === issueId) ?? ISSUES[0];
  const hits = evidenceForRef("board", issue.id).filter(
    (i) => !acted.includes(i.id) && !dismissed.includes(i.id),
  );
  const hit = hits[0];
  const owner = person(issue.ownerId);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-x-auto p-4">
        <div className="flex min-w-max gap-3 md:min-w-0 md:grid md:h-full md:grid-cols-4">
          {COLUMNS.map((col) => {
            const items = ISSUES.filter((i) => i.column === col.id);
            return (
              <section key={col.id} className="flex w-64 shrink-0 flex-col md:w-auto md:min-h-0">
                <p className="mb-2 px-1 text-xs tracking-wide text-subtle">
                  {col.label}
                  <span className="ml-2 font-mono tabular-nums">{items.length}</span>
                </p>
                <ul className="flex flex-col gap-2 md:min-h-0 md:overflow-y-auto">
                  {items.map((i) => {
                    const lit = evidenceForRef("board", i.id).some(
                      (ins) => !acted.includes(ins.id) && !dismissed.includes(ins.id),
                    );
                    return (
                      <li key={i.id}>
                        <button
                          type="button"
                          onClick={() => setIssue(i.id)}
                          className={cn(
                            "w-full rounded-lg bg-surface p-3 text-left shadow-[var(--shadow-border)] transition-[box-shadow] duration-(--motion-quick) hover:shadow-[var(--shadow-border-hover)]",
                            i.id === issue.id && "shadow-[var(--shadow-border-hover)]",
                            lit && "border-l-2 border-accent",
                          )}
                        >
                          <p className="font-mono text-xs text-subtle">{i.key}</p>
                          <p className="mt-1 text-sm text-fg">{i.title}</p>
                          <div className="mt-3 flex items-center justify-between">
                            <span className="text-xs text-muted">{i.tag}</span>
                            {i.slipped ? (
                              <span className="text-xs text-risk">Slipped {i.slipped}</span>
                            ) : (
                              <Avatar personId={i.ownerId} size="sm" />
                            )}
                          </div>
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
      <div className="border-t border-border px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-xs text-subtle">{issue.key}</p>
            <h2 className="mt-1 font-display text-xl">{issue.title}</h2>
            <p className="mt-2 max-w-prose text-sm text-muted">{issue.detail}</p>
          </div>
          <div className="flex items-center gap-2">
            <Avatar personId={issue.ownerId} size="sm" />
            <span className="text-sm text-muted">{owner?.name}</span>
          </div>
        </div>
        {hit ? (
          <button
            type="button"
            onClick={() => openInsight(hit.id)}
            className="mt-3 text-left font-display text-sm italic text-muted hover:text-fg"
          >
            Aether · {hit.whisper}
          </button>
        ) : null}
      </div>
    </div>
  );
}
