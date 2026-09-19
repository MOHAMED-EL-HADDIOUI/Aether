import { useMemo, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Avatar } from "@/components/workspace/avatar";
import { Button } from "@/components/ui/button";
import { useAether } from "@/lib/store";
import { cn } from "@/lib/utils";
import { CHANNELS, MESSAGES, YOU, evidenceForRef, person } from "@/lib/world";

export function ChatView() {
  const channelId = useAether((s) => s.channelId);
  const setChannel = useAether((s) => s.setChannel);
  const localMessages = useAether((s) => s.localMessages);
  const draft = useAether((s) => s.draft);
  const placeDraft = useAether((s) => s.placeDraft);
  const sendDraft = useAether((s) => s.sendDraft);
  const clearDraft = useAether((s) => s.clearDraft);
  const openInsight = useAether((s) => s.openInsight);
  const primaryId = useAether((s) => s.openInsightId);
  const acted = useAether((s) => s.acted);
  const dismissed = useAether((s) => s.dismissed);

  const channel = CHANNELS.find((c) => c.id === channelId) ?? CHANNELS[0];
  const messages = useMemo(() => {
    const seeded = MESSAGES.filter((m) => m.channelId === channel.id);
    const extra = localMessages
      .filter((m) => m.channelId === channel.id)
      .map((m) => ({ ...m, authorId: YOU.id }));
    return [...seeded, ...extra];
  }, [channel.id, localMessages]);

  const composeValue = draft?.tool === "chat" && draft.channelId === channel.id ? draft.text : "";
  const [local, setLocal] = useState("");
  const value = composeValue || local;

  return (
    <div className="flex h-full min-h-0">
      <aside className="hidden w-48 shrink-0 flex-col border-r border-border sm:flex">
        <p className="px-4 py-3 text-xs tracking-wide text-subtle">Channels</p>
        <nav className="flex flex-col px-2">
          {CHANNELS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChannel(c.id)}
              className={cn(
                "flex h-11 items-center justify-between rounded-sm px-3 text-sm",
                c.id === channel.id ? "bg-elevated text-fg" : "text-muted hover:text-fg",
              )}
            >
              <span className="truncate">#{c.name}</span>
              {c.unread ? (
                <span className="font-mono text-xs tabular-nums text-subtle">{c.unread}</span>
              ) : null}
            </button>
          ))}
        </nav>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 items-center gap-3 border-b border-border px-4">
          <select
            className="bg-transparent text-sm text-fg sm:hidden"
            value={channel.id}
            onChange={(e) => setChannel(e.target.value)}
            aria-label="Channel"
          >
            {CHANNELS.map((c) => (
              <option key={c.id} value={c.id} className="bg-surface">
                #{c.name}
              </option>
            ))}
          </select>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm text-fg">#{channel.name}</p>
            <p className="truncate text-xs text-subtle">{channel.topic}</p>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col gap-5">
            {messages.map((m) => {
              const author = person(m.authorId);
              const hits = evidenceForRef("chat", m.id).filter(
                (i) => !acted.includes(i.id) && !dismissed.includes(i.id),
              );
              const hit = hits[0];
              return (
                <li key={m.id} className="flex gap-3">
                  <Avatar personId={m.authorId} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-sm text-fg">{author?.name}</span>
                      <span className="text-xs text-subtle">{m.time}</span>
                    </div>
                    {hit ? (
                      <button
                        type="button"
                        onClick={() => openInsight(hit.id)}
                        className={cn(
                          "mt-1 w-full text-left text-sm leading-relaxed text-fg/90",
                          "border-l border-accent pl-3",
                          primaryId === hit.id && "text-fg",
                        )}
                      >
                        {m.body}
                      </button>
                    ) : (
                      <p className="mt-1 text-sm leading-relaxed text-fg/90">{m.body}</p>
                    )}
                    {hit ? (
                      <p className="mt-1.5 font-display text-sm italic text-muted">
                        Aether · {hit.whisper}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <form
          className="border-t border-border p-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (composeValue) {
              sendDraft();
              setLocal("");
              return;
            }
            if (!local.trim()) return;
            placeDraft({ tool: "chat", channelId: channel.id, text: local.trim() });
            queueMicrotask(() => useAether.getState().sendDraft());
            setLocal("");
          }}
        >
          <div className="flex items-end gap-2 rounded-xl bg-elevated p-2 shadow-[var(--shadow-border)]">
            <label className="sr-only" htmlFor="chat-compose">
              Message
            </label>
            <textarea
              id="chat-compose"
              rows={composeValue ? 3 : 1}
              value={value}
              onChange={(e) => {
                if (composeValue) {
                  placeDraft({ tool: "chat", channelId: channel.id, text: e.target.value });
                } else {
                  setLocal(e.target.value);
                }
              }}
              placeholder={`Message #${channel.name}`}
              className="min-h-11 w-full resize-none bg-transparent px-3 py-2 text-sm text-fg placeholder:text-subtle focus:outline-none"
            />
            <div className="flex flex-col gap-1">
              {composeValue ? (
                <Button type="button" variant="ghost" size="sm" onClick={clearDraft}>
                  Clear
                </Button>
              ) : null}
              <Button type="submit" size="icon" className="size-11 rounded-lg" aria-label="Send">
                <ArrowUp />
              </Button>
            </div>
          </div>
          {composeValue ? (
            <p className="mt-2 px-1 font-display text-sm italic text-muted">Drafted by Aether. Edit or send.</p>
          ) : null}
        </form>
      </section>
    </div>
  );
}
