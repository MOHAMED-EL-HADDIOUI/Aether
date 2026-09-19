import { useState } from "react";
import { Avatar } from "@/components/workspace/avatar";
import { Button } from "@/components/ui/button";
import { useAether } from "@/lib/store";
import { cn } from "@/lib/utils";
import { MAIL, evidenceForRef, person } from "@/lib/world";

export function MailView() {
  const mailId = useAether((s) => s.mailId);
  const setMail = useAether((s) => s.setMail);
  const draft = useAether((s) => s.draft);
  const placeDraft = useAether((s) => s.placeDraft);
  const sendDraft = useAether((s) => s.sendDraft);
  const clearDraft = useAether((s) => s.clearDraft);
  const openInsight = useAether((s) => s.openInsight);
  const acted = useAether((s) => s.acted);
  const dismissed = useAether((s) => s.dismissed);
  const [replyOpen, setReplyOpen] = useState(false);

  const thread = MAIL.find((m) => m.id === mailId) ?? MAIL[0];
  const hits = evidenceForRef("mail", thread.id).filter(
    (i) => !acted.includes(i.id) && !dismissed.includes(i.id),
  );
  const hit = hits[0];
  const composeValue = draft?.tool === "mail" ? draft.text : "";

  return (
    <div className="flex h-full min-h-0">
      <aside className="hidden w-72 shrink-0 flex-col border-r border-border md:flex">
        <p className="px-4 py-3 text-xs tracking-wide text-subtle">Inbox</p>
        <ul className="flex flex-col">
          {MAIL.map((m) => {
            const from = person(m.fromId);
            const lit = evidenceForRef("mail", m.id).some(
              (i) => !acted.includes(i.id) && !dismissed.includes(i.id),
            );
            return (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => {
                    setMail(m.id);
                    setReplyOpen(false);
                  }}
                  className={cn(
                    "flex w-full flex-col gap-1 border-l-2 px-4 py-3 text-left",
                    m.id === thread.id ? "border-accent bg-elevated" : "border-transparent hover:bg-elevated/50",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-sm text-fg">{from?.name}</span>
                    <span className="shrink-0 text-xs text-subtle">{m.time}</span>
                  </div>
                  <span className="truncate text-sm text-fg/90">{m.subject}</span>
                  <span className="truncate text-xs text-muted">{m.preview}</span>
                  {lit ? <span className="font-display text-xs italic text-muted">Marked by Aether</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <div className="border-b border-border px-4 py-2 md:hidden">
          <label className="sr-only" htmlFor="mail-select">
            Thread
          </label>
          <select
            id="mail-select"
            className="h-11 w-full bg-transparent text-sm"
            value={thread.id}
            onChange={(e) => setMail(e.target.value)}
          >
            {MAIL.map((m) => (
              <option key={m.id} value={m.id} className="bg-surface">
                {m.subject}
              </option>
            ))}
          </select>
        </div>

        <article className="min-h-0 flex-1 overflow-y-auto px-5 py-6">
          <p className="text-xs text-subtle">{thread.time}</p>
          <h2 className="mt-2 font-display text-2xl leading-snug text-fg">{thread.subject}</h2>
          <div className="mt-4 flex items-center gap-3">
            <Avatar personId={thread.fromId} />
            <div>
              <p className="text-sm text-fg">{person(thread.fromId)?.name}</p>
              <p className="text-xs text-muted">to {thread.toLabel}</p>
            </div>
          </div>
          <div className={cn("mt-6 max-w-prose text-sm leading-relaxed text-fg/90", hit && "border-l border-accent pl-4")}>
            {thread.body.split("\n").map((para, i) => (
              <p key={i} className={para ? "mb-3" : "mb-2"}>
                {para}
              </p>
            ))}
          </div>
          {hit ? (
            <button
              type="button"
              onClick={() => openInsight(hit.id)}
              className="mt-2 text-left font-display text-sm italic text-muted hover:text-fg"
            >
              Aether · {hit.whisper}
            </button>
          ) : null}

          <div className="mt-8">
            {!replyOpen && !composeValue ? (
              <Button variant="outline" onClick={() => setReplyOpen(true)}>
                Reply
              </Button>
            ) : (
              <div className="rounded-xl bg-elevated p-3 shadow-[var(--shadow-border)]">
                <textarea
                  rows={5}
                  value={composeValue || ""}
                  onChange={(e) =>
                    placeDraft({ tool: "mail", mailId: thread.id, text: e.target.value })
                  }
                  placeholder="Reply from Avery Kim"
                  className="w-full resize-none bg-transparent px-2 py-2 text-sm text-fg placeholder:text-subtle focus:outline-none"
                />
                <div className="mt-2 flex justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      clearDraft();
                      setReplyOpen(false);
                    }}
                  >
                    Discard
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      sendDraft();
                      setReplyOpen(false);
                    }}
                  >
                    Send
                  </Button>
                </div>
                {composeValue ? (
                  <p className="mt-2 font-display text-sm italic text-muted">Drafted by Aether.</p>
                ) : null}
              </div>
            )}
          </div>
        </article>
      </section>
    </div>
  );
}
