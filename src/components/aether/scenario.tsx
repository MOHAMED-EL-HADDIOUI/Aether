import { useState } from "react";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as ReTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { modelCustomPath, type ModeledPath } from "@/lib/ask-aether";
import { useAether } from "@/lib/store";
import { money, type Insight } from "@/lib/world";
import { cn } from "@/lib/utils";

const WEEKS = ["Now", "+1w", "+2w", "+3w"];

export function ScenarioBlock({ insight }: { insight: Insight }) {
  const scenarioId = useAether((s) => s.scenarioId);
  const setScenario = useAether((s) => s.setScenario);
  const customOpen = useAether((s) => s.customOpen);
  const setCustomOpen = useAether((s) => s.setCustomOpen);
  const actOnInsight = useAether((s) => s.actOnInsight);
  const placeDraft = useAether((s) => s.placeDraft);
  const setTool = useAether((s) => s.setTool);
  const setToast = useAether((s) => s.setToast);
  const closeInsight = useAether((s) => s.closeInsight);

  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [custom, setCustom] = useState<ModeledPath | null>(null);

  const paths = insight.scenarios ?? [];
  const active = paths.find((p) => p.id === scenarioId) ?? paths[0];
  const chart = active
    ? active.closePct.map((v, i) => ({ week: WEEKS[i] ?? `+${i}w`, close: v }))
    : [];

  async function runCustom() {
    if (!question.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const result = await modelCustomPath({ data: { question: question.trim() } });
      if (!result.ok) {
        setError(result.error);
        setCustom(null);
      } else {
        setCustom(result.path);
      }
    } catch {
      setError("Aether could not model this.");
    } finally {
      setBusy(false);
    }
  }

  if (!paths.length && !customOpen) return null;

  return (
    <div className="mt-8">
      <p className="text-xs tracking-wide text-subtle">Scenario</p>
      <div className="mt-3 flex flex-col gap-2">
        {paths.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setScenario(p.id)}
            className={cn(
              "rounded-lg px-3 py-3 text-left shadow-[var(--shadow-border)]",
              p.id === active?.id ? "bg-elevated" : "bg-transparent hover:bg-elevated/60",
            )}
          >
            <p className="text-sm text-fg">{p.title}</p>
            <p className="mt-1 text-xs text-muted">{p.summary}</p>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCustomOpen(true)}
          className={cn(
            "rounded-lg px-3 py-3 text-left text-sm text-muted shadow-[var(--shadow-border)] hover:text-fg",
            customOpen && "bg-elevated text-fg",
          )}
        >
          Model another path
        </button>
      </div>

      {active && !customOpen ? (
        <div className="mt-5">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chart} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <XAxis dataKey="week" stroke="currentColor" className="text-subtle" tick={{ fill: "currentColor", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} stroke="currentColor" className="text-subtle" tick={{ fill: "currentColor", fontSize: 11 }} axisLine={false} tickLine={false} />
                <ReTooltip
                  contentStyle={{
                    background: "var(--color-elevated)",
                    border: "1px solid color-mix(in oklab, var(--color-fg) 12%, transparent)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(v) => [`${v}%`, "Close"]}
                />
                <Line type="monotone" dataKey="close" stroke="var(--color-accent)" strokeWidth={1.75} dot={{ r: 3, fill: "var(--color-accent)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs text-subtle">Expected value</p>
              <p className="font-mono text-lg tabular-nums">{money(active.expected)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-subtle">Close at +3w</p>
              <p className="font-mono text-lg tabular-nums">{active.closePct.at(-1)}%</p>
            </div>
          </div>
          <ul className="mt-4 space-y-1.5">
            {active.tradeoffs.map((t) => (
              <li key={t} className="text-sm text-muted">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-fg">{active.move}</p>
          <Button
            className="mt-4"
            variant="inverse"
            onClick={() => {
              actOnInsight(insight.id);
            }}
          >
            Take this path
          </Button>
        </div>
      ) : null}

      {customOpen ? (
        <div className="mt-5">
          <label htmlFor="custom-path" className="text-sm text-muted">
            Describe a third path
          </label>
          <textarea
            id="custom-path"
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What if we split the deal, or bring David into Monday’s review?"
            className="mt-2 w-full rounded-lg bg-elevated px-3 py-2 text-sm text-fg placeholder:text-subtle shadow-[var(--shadow-border)] focus:outline-none focus:ring-2 focus:ring-ring/60"
          />
          <div className="mt-2 flex justify-end">
            <Button size="sm" variant="inverse" disabled={busy || !question.trim()} onClick={runCustom}>
              {busy ? "Modeling…" : "Model"}
            </Button>
          </div>
          {busy ? <p className="shimmer mt-3 h-4 rounded-sm text-xs text-muted">Reading Palisade’s local shards…</p> : null}
          {error ? <p className="mt-3 text-sm text-muted">{error}</p> : null}
          {custom ? (
            <div className="mt-4 rounded-lg bg-elevated p-4 shadow-[var(--shadow-border)]">
              <p className="font-display text-lg">{custom.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{custom.verdict}</p>
              <div className="mt-3 flex gap-6 font-mono text-sm tabular-nums">
                <span>{custom.closePct}% close</span>
                <span>{custom.expected}</span>
              </div>
              <ul className="mt-3 space-y-1">
                {custom.tradeoffs.map((t) => (
                  <li key={t} className="text-sm text-muted">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-fg">{custom.move}</p>
              <Button
                className="mt-4"
                size="sm"
                onClick={() => {
                  placeDraft({
                    tool: "chat",
                    channelId: "exec",
                    text: `${custom.move}`,
                  });
                  setTool("chat");
                  closeInsight();
                  setToast("Draft placed in #exec.");
                }}
              >
                Draft the move
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
