/**
 * Deterministic local what-if model for the Aether demo (§22/23 of the master
 * prompt). No network, no randomness: the same inputs always produce the same
 * outputs. Used as the primary "Model another path" engine and as the graceful
 * fallback when the optional Grok path (`ask-aether.ts`) is unavailable.
 */

export type ExecEngagement = 0 | 1 | 2; // low / medium / high
export type DelayWeeks = 0 | 2 | 4 | 8;
export type Staffing = 0 | 1; // current / boosted

export interface WhatIfInputs {
  exec: ExecEngagement;
  delayWks: DelayWeeks;
  staffing: Staffing;
}

export interface WhatIfBase {
  /** Current close probability, 0–100. */
  closePct: number;
  /** Deal value in dollars (for expected-value math). */
  dealValue: number;
}

export interface WhatIfResult {
  closePct: number;
  expected: number;
  risk: "low" | "watch" | "high";
  verdict: string;
  tradeoffs: string[];
  move: string;
}

export const EXEC_LABELS = ["Low", "Medium", "High"] as const;
export const DELAY_LABELS = ["None", "2 wks", "4 wks", "8 wks"] as const;
export const STAFFING_LABELS = ["Current", "Boosted"] as const;

const EXEC_DELTA = [-6, 3, 8] as const;
const DELAY_DELTA: Record<DelayWeeks, number> = { 0: 0, 2: -7, 4: -14, 8: -24 };
const STAFFING_DELTA = [0, 12] as const;

function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

/** Transparent derived model — every change visibly updates the UI. */
export function modelWhatIf(base: WhatIfBase, inputs: WhatIfInputs): WhatIfResult {
  const closePct = clamp(
    Math.round(
      base.closePct +
        EXEC_DELTA[inputs.exec] +
        DELAY_DELTA[inputs.delayWks] +
        STAFFING_DELTA[inputs.staffing],
    ),
    5,
    97,
  );
  const expected = Math.round((base.dealValue * closePct) / 100);
  const risk = closePct >= 75 ? "low" : closePct >= 55 ? "watch" : "high";

  const lever =
    inputs.staffing === 1 && STAFFING_DELTA[1] >= Math.abs(DELAY_DELTA[inputs.delayWks])
      ? "staffing"
      : inputs.delayWks >= 4
        ? "delay"
        : inputs.exec === 2
          ? "exec"
          : "drift";

  const verdict =
    lever === "staffing"
      ? `A second engineer through Friday recovers the Monday review. Close firms to an estimated ${closePct}%.`
      : lever === "delay"
        ? `Slipping ${inputs.delayWks} weeks trades the champion's window for calendar comfort. Close falls to an estimated ${closePct}%.`
        : lever === "exec"
          ? `Visible executive ownership steadies procurement. Close firms to an estimated ${closePct}%.`
          : `Without intervention the current drift continues. Close sits at an estimated ${closePct}%.`;

  const tradeoffs = [
    inputs.staffing === 1
      ? "Analytics v2 borrows one engineer — the 3 Oct demo gets thinner."
      : "Engineering stays on the current plan — the SAML mapper stays solo.",
    inputs.delayWks > 0
      ? `A ${inputs.delayWks}-week slip outlives Maya's last day; David inherits cold.`
      : "The 15 Oct date holds only if Monday's review passes.",
    inputs.exec === 2
      ? "Executive air cover costs one honest board conversation about October."
      : "No executive signal — procurement reads silence as risk.",
  ];

  const move =
    lever === "delay"
      ? "Priya sends Maya a written reset today so the date does not die in her out-of-office."
      : "Eliot takes one Analytics engineer through Friday; Priya books Maya and Samir for tomorrow 9:00.";

  return { closePct, expected, risk, verdict, tradeoffs, move };
}
