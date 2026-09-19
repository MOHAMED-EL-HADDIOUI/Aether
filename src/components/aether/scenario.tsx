import { useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip as ReTooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { modelCustomPath, type ModeledPath } from "@/lib/ask-aether";
import { useAether } from "@/lib/store";
import {
  DELAY_LABELS,
  EXEC_LABELS,
  STAFFING_LABELS,
  modelWhatIf,
  type DelayWeeks,
  type ExecEngagement,
  type Staffing,
} from "@/lib/what-if";
import { money, type Insight } from "@/lib/world";
import { cn } from "@/lib/utils";

const WEEKS = ["Now", "+1w", "+2w", "+3w"];
const DELAY_VALUES: DelayWeeks[] = [0, 2, 4, 8];

/** Fictional baseline for the Northstar close — the demo's shared assumption. */
const NORTHSTAR_BASE = { closePct: 78, dealValue: 2_400_000 };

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
  const [exec, setExec] = useState<ExecEngagement>(1);
  const [delay, setDelay] = useState<DelayWeeks>(0);
  const [staffing, setStaffing] = useState<Staffing>(0);

  const local = modelWhatIf(NORTHSTAR_BASE, { exec, delayWks: delay, staffing });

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

  // Every insight gets the local what-if modeler, even without preset paths.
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
                <XAxis
                  dataKey="week"
                  stroke="currentColor"
                  className="text-subtle"
                  tick={{ fill: "currentColor", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  stroke="currentColor"
                  className="text-subtle"
                  tick={{ fill: "currentColor", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <ReTooltip
                  contentStyle={{
                    background: "var(--color-elevated)",
                    border: "1px solid color-mix(in oklab, var(--color-fg) 12%, transparent)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                  formatter={(v) => [`${v}%`, "Close"]}
                />
                <Line
                  type="monotone"
                  dataKey="close"
                  stroke="var(--color-accent)"
                  strokeWidth={1.75}
                  dot={{ r: 3, fill: "var(--color-accent)" }}
                />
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
          <p className="text-xs tracking-wide text-subtle">
            Model another path — locally, instantly
          </p>
          <VariableRow
            label="Executive involvement"
            options={EXEC_LABELS}
            value={exec}
            onSelect={(i) => setExec(i as ExecEngagement)}
          />
          <VariableRow
            label="Launch delay"
            options={DELAY_LABELS}
            value={DELAY_VALUES.indexOf(delay)}
            onSelect={(i) => setDelay(DELAY_VALUES[i] ?? 0)}
          />
          <VariableRow
            label="Implementation staffing"
            options={STAFFING_LABELS}
            value={staffing}
            onSelect={(i) => setStaffing(i as Staffing)}
          />

          <div className="mt-4 rounded-lg bg-elevated p-4 shadow-[var(--shadow-border)]">
            <p className="text-sm leading-relaxed text-fg">{local.verdict}</p>
            <div className="mt-3 flex flex-wrap gap-6 font-mono text-sm tabular-nums">
              <span>{local.closePct}% close</span>
              <span>{money(local.expected)} expected</span>
              <span className="text-muted">{local.risk} risk</span>
            </div>
            <ul className="mt-3 space-y-1">
              {local.tradeoffs.map((t) => (
                <li key={t} className="text-sm text-muted">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-fg">{local.move}</p>
            <Button
              className="mt-4"
              size="sm"
              onClick={() => {
                placeDraft({ tool: "chat", channelId: "exec", text: local.move });
                setTool("chat");
                closeInsight();
                setToast("Draft placed in #exec.");
              }}
            >
              Draft the move
            </Button>
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <label htmlFor="custom-path" className="text-sm text-muted">
              Or describe it in words — refined with AI when available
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
              <Button
                size="sm"
                variant="inverse"
                disabled={busy || !question.trim()}
                onClick={runCustom}
              >
                {busy ? "Modeling…" : "Model with AI"}
              </Button>
            </div>
            {busy ? (
              <p className="shimmer mt-3 h-4 rounded-sm text-xs text-muted">
                Reading Palisade’s local shards…
              </p>
            ) : null}
            {error ? (
              <p className="mt-3 text-sm text-muted">
                {error} The variables above still model locally.
              </p>
            ) : null}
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
        </div>
      ) : null}
    </div>
  );
}

function VariableRow({
  label,
  options,
  value,
  onSelect,
}: {
  label: string;
  options: readonly string[];
  value: number;
  onSelect: (index: number) => void;
}) {
  return (
    <div className="mt-3">
      <p className="text-xs text-subtle">{label}</p>
      <div className="mt-1.5 flex flex-wrap gap-1" role="group" aria-label={label}>
        {options.map((o, i) => (
          <button
            key={o}
            type="button"
            aria-pressed={i === value}
            onClick={() => onSelect(i)}
            className={cn(
              "h-9 rounded-sm px-3 text-sm",
              i === value ? "bg-fg text-bg" : "text-muted hover:text-fg",
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}
