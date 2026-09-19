import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import { modelWhatIf } from "./what-if.ts";

const BASE = { closePct: 78, dealValue: 2_400_000 };

describe("what-if model", () => {
  it("is deterministic: same inputs always give same outputs", () => {
    const a = modelWhatIf(BASE, { exec: 2, delayWks: 0, staffing: 1 });
    const b = modelWhatIf(BASE, { exec: 2, delayWks: 0, staffing: 1 });
    assert.deepEqual(a, b);
  });

  it("boosting staffing raises close probability", () => {
    const before = modelWhatIf(BASE, { exec: 1, delayWks: 0, staffing: 0 });
    const after = modelWhatIf(BASE, { exec: 1, delayWks: 0, staffing: 1 });
    assert.ok(after.closePct > before.closePct);
  });

  it("delay lowers close probability monotonically", () => {
    const delays = [0, 2, 4, 8] as const;
    const closes = delays.map(
      (d) => modelWhatIf(BASE, { exec: 1, delayWks: d, staffing: 0 }).closePct,
    );
    for (let i = 1; i < closes.length; i += 1) assert.ok(closes[i] < closes[i - 1]);
  });

  it("clamps into 5..97 and derives expected value from close", () => {
    const r = modelWhatIf(BASE, { exec: 0, delayWks: 8, staffing: 0 });
    assert.ok(r.closePct >= 5 && r.closePct <= 97);
    assert.equal(r.expected, Math.round((BASE.dealValue * r.closePct) / 100));
    assert.equal(r.risk, "high");
  });

  it("high engagement + staffing reads as low risk with a concrete move", () => {
    const r = modelWhatIf(BASE, { exec: 2, delayWks: 0, staffing: 1 });
    assert.equal(r.risk, "low");
    assert.ok(r.verdict.length > 0 && r.move.length > 0 && r.tradeoffs.length === 3);
  });
});
