import { create } from "zustand";
import { persist } from "zustand/middleware";
import { INSIGHTS, SENSITIVITY_MIN, type Insight, type Sensitivity, type ToolId } from "./world.ts";

export interface LocalMessage {
  id: string;
  channelId: string;
  time: string;
  body: string;
}

export interface SnoozedInsight {
  id: string;
  /** Epoch ms when the insight returns to the queue. */
  until: number;
}

export const SNOOZE_OPTIONS = [
  { id: "hour", label: "1 hour", ms: 3_600_000 },
  { id: "tomorrow", label: "Tomorrow", ms: 24 * 3_600_000 },
  { id: "week", label: "Next week", ms: 7 * 24 * 3_600_000 },
] as const;

export type SnoozeOptionId = (typeof SNOOZE_OPTIONS)[number]["id"];

interface AetherState {
  hydrated: boolean;
  entered: boolean;
  tool: ToolId;
  channelId: string;
  mailId: string;
  dealId: string;
  issueId: string;
  sensitivity: Sensitivity;
  dismissed: string[];
  snoozed: SnoozedInsight[];
  acted: string[];
  openInsightId: string | null;
  privacyOpen: boolean;
  settingsOpen: boolean;
  paletteOpen: boolean;
  scenarioId: string | null;
  customOpen: boolean;
  draft: { tool: ToolId; channelId?: string; mailId?: string; text: string } | null;
  localMessages: LocalMessage[];
  toast: string | null;
  shareGradients: boolean;
  enter: () => void;
  resetDemo: () => void;
  setHydrated: () => void;
  setTool: (tool: ToolId) => void;
  setChannel: (id: string) => void;
  setMail: (id: string) => void;
  setDeal: (id: string) => void;
  setIssue: (id: string) => void;
  setSensitivity: (s: Sensitivity) => void;
  openInsight: (id: string) => void;
  closeInsight: () => void;
  dismissInsight: (id: string) => void;
  snoozeInsight: (id: string, optionId: SnoozeOptionId) => void;
  actOnInsight: (id: string) => void;
  setPrivacyOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  setPaletteOpen: (open: boolean) => void;
  setScenario: (id: string | null) => void;
  setCustomOpen: (open: boolean) => void;
  placeDraft: (draft: AetherState["draft"]) => void;
  clearDraft: () => void;
  sendDraft: () => void;
  setToast: (toast: string | null) => void;
  setShareGradients: (on: boolean) => void;
}

const initial = {
  entered: false,
  tool: "chat" as ToolId,
  channelId: "northstar",
  mailId: "e1",
  dealId: "d-northstar",
  issueId: "i-saml",
  sensitivity: "balanced" as Sensitivity,
  dismissed: [] as string[],
  snoozed: [] as SnoozedInsight[],
  acted: [] as string[],
  openInsightId: null as string | null,
  privacyOpen: false,
  settingsOpen: false,
  paletteOpen: false,
  scenarioId: null as string | null,
  customOpen: false,
  draft: null as AetherState["draft"],
  localMessages: [] as LocalMessage[],
  toast: null as string | null,
  shareGradients: true,
};

export function eligibleInsights(
  sensitivity: Sensitivity,
  dismissed: string[],
  snoozed: SnoozedInsight[],
  acted: string[],
  now: number = Date.now(),
): Insight[] {
  const min = SENSITIVITY_MIN[sensitivity];
  return INSIGHTS.filter(
    (i) =>
      i.confidence >= min &&
      !dismissed.includes(i.id) &&
      !snoozed.some((s) => s.id === i.id && s.until > now) &&
      !acted.includes(i.id),
  ).sort((a, b) => b.confidence - a.confidence);
}

export const useAether = create<AetherState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      ...initial,
      setHydrated: () => set({ hydrated: true }),
      enter: () => set({ entered: true }),
      resetDemo: () =>
        set({
          ...initial,
          hydrated: true,
          entered: true,
          openInsightId: null,
          privacyOpen: false,
          settingsOpen: false,
          paletteOpen: false,
          scenarioId: null,
          customOpen: false,
          draft: null,
          toast: null,
        }),
      setTool: (tool) => set({ tool, settingsOpen: false }),
      setChannel: (channelId) => set({ channelId, tool: "chat" }),
      setMail: (mailId) => set({ mailId, tool: "mail" }),
      setDeal: (dealId) => set({ dealId, tool: "crm" }),
      setIssue: (issueId) => set({ issueId, tool: "board" }),
      setSensitivity: (sensitivity) => set({ sensitivity }),
      openInsight: (openInsightId) =>
        set({
          openInsightId,
          privacyOpen: false,
          settingsOpen: false,
          customOpen: false,
          scenarioId: INSIGHTS.find((i) => i.id === openInsightId)?.scenarios?.[0]?.id ?? null,
        }),
      closeInsight: () => set({ openInsightId: null, customOpen: false, scenarioId: null }),
      dismissInsight: (id) => {
        const dismissed = [...get().dismissed, id];
        set({
          dismissed,
          openInsightId: get().openInsightId === id ? null : get().openInsightId,
          toast: "Quiet. It will not come back.",
        });
      },
      snoozeInsight: (id, optionId) => {
        const option = SNOOZE_OPTIONS.find((o) => o.id === optionId) ?? SNOOZE_OPTIONS[1];
        const until = Date.now() + option.ms;
        set({
          snoozed: [...get().snoozed.filter((s) => s.id !== id), { id, until }],
          openInsightId: get().openInsightId === id ? null : get().openInsightId,
          toast: `Snoozed until ${option.label.toLowerCase()}.`,
        });
      },
      actOnInsight: (id) => {
        const insight = INSIGHTS.find((i) => i.id === id);
        if (!insight) return;
        set({
          acted: [...get().acted, id],
          openInsightId: null,
          tool: insight.action.tool,
          channelId: insight.action.channelId ?? get().channelId,
          mailId: insight.action.mailId ?? get().mailId,
          dealId: insight.action.dealId ?? get().dealId,
          issueId: insight.action.issueId ?? get().issueId,
          draft: {
            tool: insight.action.tool,
            channelId: insight.action.channelId,
            mailId: insight.action.mailId,
            text: insight.action.draft,
          },
          toast: "Draft placed in context.",
        });
      },
      setPrivacyOpen: (privacyOpen) =>
        set({
          privacyOpen,
          settingsOpen: false,
          openInsightId: privacyOpen ? null : get().openInsightId,
        }),
      setSettingsOpen: (settingsOpen) => set({ settingsOpen }),
      setPaletteOpen: (paletteOpen) => set({ paletteOpen }),
      setScenario: (scenarioId) => set({ scenarioId, customOpen: false }),
      setCustomOpen: (customOpen) => set({ customOpen }),
      placeDraft: (draft) => set({ draft }),
      clearDraft: () => set({ draft: null }),
      sendDraft: () => {
        const draft = get().draft;
        if (!draft?.text.trim()) return;
        if (draft.tool === "chat" && draft.channelId) {
          const now = new Date();
          const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
          set({
            localMessages: [
              ...get().localMessages,
              {
                id: `local-${Date.now()}`,
                channelId: draft.channelId,
                time,
                body: draft.text,
              },
            ],
            draft: null,
            toast: "Sent. Palisade will see it as you.",
          });
          return;
        }
        set({
          draft: null,
          toast: "Filed. Aether stays out of the way.",
        });
      },
      setToast: (toast) => set({ toast }),
      setShareGradients: (shareGradients) => set({ shareGradients }),
    }),
    {
      name: "aether-palisade-v1",
      version: 2,
      skipHydration: true,
      migrate: (state) => {
        const s = state as Record<string, unknown>;
        // v1 stored snoozed as bare ids with no expiry — drop them so stale
        // snoozes can't hide insights forever.
        if (Array.isArray(s.snoozed) && s.snoozed.some((v) => typeof v === "string")) {
          return { ...(s as object), snoozed: [] } as never;
        }
        return state as never;
      },
      partialize: (s) => ({
        entered: s.entered,
        sensitivity: s.sensitivity,
        dismissed: s.dismissed,
        snoozed: s.snoozed,
        acted: s.acted,
        shareGradients: s.shareGradients,
      }),
    },
  ),
);

export function usePrimaryInsight() {
  return useAether(
    (s) => eligibleInsights(s.sensitivity, s.dismissed, s.snoozed, s.acted)[0] ?? null,
  );
}
