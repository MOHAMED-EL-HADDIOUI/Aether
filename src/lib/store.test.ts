import { strict as assert } from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { eligibleInsights, useAether } from "./store.ts";

beforeEach(() => {
  useAether.getState().resetDemo();
});

describe("insight ranking", () => {
  it("quiet / balanced / alert produce different visible sets", () => {
    const s = useAether.getState();
    const quiet = eligibleInsights("quiet", s.dismissed, s.snoozed, s.acted);
    const balanced = eligibleInsights("balanced", s.dismissed, s.snoozed, s.acted);
    const alert = eligibleInsights("alert", s.dismissed, s.snoozed, s.acted);
    assert.equal(quiet.length, 1);
    assert.equal(balanced.length, 4);
    assert.equal(alert.length, 5);
  });

  it("orders by confidence descending, never random", () => {
    const s = useAether.getState();
    const list = eligibleInsights("alert", s.dismissed, s.snoozed, s.acted);
    const scores = list.map((i) => i.confidence);
    assert.deepEqual(
      scores,
      [...scores].sort((a, b) => b - a),
    );
  });
});

describe("insight state transitions", () => {
  it("dismiss removes the insight from the queue", () => {
    useAether.getState().dismissInsight("northstar-slip");
    const s = useAether.getState();
    assert.ok(s.dismissed.includes("northstar-slip"));
    assert.ok(
      !eligibleInsights("quiet", s.dismissed, s.snoozed, s.acted).some(
        (i) => i.id === "northstar-slip",
      ),
    );
  });

  it("snooze hides until expiry, then the insight returns", () => {
    useAether.getState().snoozeInsight("northstar-slip", "week");
    const s = useAether.getState();
    assert.equal(s.snoozed.length, 1);
    assert.ok(
      !eligibleInsights("quiet", s.dismissed, s.snoozed, s.acted).some(
        (i) => i.id === "northstar-slip",
      ),
    );
    const inEightDays = Date.now() + 8 * 24 * 3_600_000;
    assert.ok(
      eligibleInsights("quiet", s.dismissed, s.snoozed, s.acted, inEightDays).some(
        (i) => i.id === "northstar-slip",
      ),
    );
  });

  it("act marks acted, closes the panel, and places the draft", () => {
    const st = useAether.getState();
    st.openInsight("northstar-slip");
    st.actOnInsight("northstar-slip");
    const s = useAether.getState();
    assert.ok(s.acted.includes("northstar-slip"));
    assert.equal(s.openInsightId, null);
    assert.equal(s.draft?.tool, "chat");
    assert.equal(s.draft?.channelId, "northstar");
    assert.ok(s.draft!.text.length > 0);
  });
});

describe("draft flow", () => {
  it("sending a chat draft appends a local message and clears the draft", () => {
    const st = useAether.getState();
    st.placeDraft({ tool: "chat", channelId: "northstar", text: "hello" });
    st.sendDraft();
    const s = useAether.getState();
    assert.equal(s.draft, null);
    assert.equal(s.localMessages.length, 1);
    assert.equal(s.localMessages[0].body, "hello");
    assert.ok(typeof s.toast === "string" && s.toast.length > 0);
  });
});

describe("reset", () => {
  it("returns the application to its initial state", () => {
    const st = useAether.getState();
    st.setSensitivity("alert");
    st.dismissInsight("northstar-slip");
    st.openInsight("saml-reallocate");
    st.placeDraft({ tool: "mail", text: "x" });
    st.setPrivacyOpen(true);
    st.resetDemo();
    const s = useAether.getState();
    assert.equal(s.sensitivity, "balanced");
    assert.deepEqual(s.dismissed, []);
    assert.deepEqual(s.snoozed, []);
    assert.deepEqual(s.acted, []);
    assert.deepEqual(s.localMessages, []);
    assert.equal(s.draft, null);
    assert.equal(s.openInsightId, null);
    assert.equal(s.privacyOpen, false);
    assert.equal(s.toast, null);
    assert.equal(s.entered, true);
  });
});
