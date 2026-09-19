export type ToolId = "chat" | "mail" | "crm" | "board";
export type InsightKind = "risk" | "decision" | "opportunity";
export type Sensitivity = "quiet" | "balanced" | "alert";
export type BoardColumn = "backlog" | "doing" | "review" | "done";
export type DealStage = "discover" | "qualify" | "proposal" | "commit" | "closed";

export interface Person {
  id: string;
  name: string;
  role: string;
  initials: string;
  org: "palisade" | "northstar" | "external";
}

export interface ChatChannel {
  id: string;
  name: string;
  topic: string;
  unread?: number;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  authorId: string;
  time: string;
  body: string;
}

export interface MailThread {
  id: string;
  fromId: string;
  toLabel: string;
  subject: string;
  time: string;
  preview: string;
  body: string;
  unread?: boolean;
}

export interface Deal {
  id: string;
  name: string;
  account: string;
  amount: number;
  stage: DealStage;
  ownerId: string;
  close: string;
  nextStep: string;
  health: "steady" | "watch" | "slip";
}

export interface Issue {
  id: string;
  key: string;
  title: string;
  column: BoardColumn;
  ownerId: string;
  tag: string;
  detail: string;
  slipped?: string;
}

export interface Evidence {
  tool: ToolId;
  refId: string;
  label: string;
  quote: string;
}

export interface ScenarioPath {
  id: string;
  title: string;
  summary: string;
  closePct: number[];
  expected: number;
  tradeoffs: string[];
  move: string;
}

export interface Insight {
  id: string;
  kind: InsightKind;
  confidence: number;
  whisper: string;
  headline: string;
  body: string;
  recommendation: string;
  evidence: Evidence[];
  scenarios?: ScenarioPath[];
  action: {
    label: string;
    tool: ToolId;
    channelId?: string;
    mailId?: string;
    dealId?: string;
    issueId?: string;
    draft: string;
  };
}

export const TOOLS: { id: ToolId; label: string }[] = [
  { id: "chat", label: "Chat" },
  { id: "mail", label: "Mail" },
  { id: "crm", label: "Pipeline" },
  { id: "board", label: "Board" },
];

export const PEOPLE: Record<string, Person> = {
  avery: {
    id: "avery",
    name: "Avery Kim",
    role: "CEO",
    initials: "AK",
    org: "palisade",
  },
  priya: {
    id: "priya",
    name: "Priya Shah",
    role: "Account executive",
    initials: "PS",
    org: "palisade",
  },
  eliot: {
    id: "eliot",
    name: "Eliot Voss",
    role: "Engineering lead",
    initials: "EV",
    org: "palisade",
  },
  ren: {
    id: "ren",
    name: "Ren Okada",
    role: "Customer success",
    initials: "RO",
    org: "palisade",
  },
  samir: {
    id: "samir",
    name: "Samir Ali",
    role: "Counsel",
    initials: "SA",
    org: "palisade",
  },
  nia: {
    id: "nia",
    name: "Nia Brooks",
    role: "Support lead",
    initials: "NB",
    org: "palisade",
  },
  chris: {
    id: "chris",
    name: "Chris Lang",
    role: "Product",
    initials: "CL",
    org: "palisade",
  },
  jordan: {
    id: "jordan",
    name: "Jordan Hale",
    role: "VP Sales",
    initials: "JH",
    org: "palisade",
  },
  maya: {
    id: "maya",
    name: "Maya Chen",
    role: "VP IT, Northstar Health",
    initials: "MC",
    org: "northstar",
  },
  digest: {
    id: "digest",
    name: "Industry desk",
    role: "Briefing",
    initials: "ID",
    org: "external",
  },
};

export const YOU = PEOPLE.avery;

export const CHANNELS: ChatChannel[] = [
  { id: "northstar", name: "northstar", topic: "Northstar Health · $2.4M close", unread: 3 },
  { id: "eng-saml", name: "eng-saml", topic: "SAML / ADFS for enterprise IdPs" },
  { id: "exec", name: "exec", topic: "Avery, Jordan, Chris" },
  { id: "cs-alerts", name: "cs-alerts", topic: "Sev-2 and up", unread: 1 },
];

export const MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    channelId: "northstar",
    authorId: "priya",
    time: "09:14",
    body: "Maya confirmed the security review for Monday. Last working day before her leave.",
  },
  {
    id: "m2",
    channelId: "northstar",
    authorId: "ren",
    time: "09:22",
    body: "She is the only person at Northstar who has actually used the sandbox. Their CISO, David, has been copied on every note and has never joined a call.",
  },
  {
    id: "m3",
    channelId: "northstar",
    authorId: "eliot",
    time: "10:03",
    body: "The SAML IdP mapping still fails on their ADFS claim. That is the Monday review. I do not have it green by Monday without a second engineer.",
  },
  {
    id: "m4",
    channelId: "northstar",
    authorId: "jordan",
    time: "10:11",
    body: "We cannot slip the date. The board already heard October 15.",
  },
  {
    id: "m5",
    channelId: "eng-saml",
    authorId: "eliot",
    time: "Tue",
    body: "Solo on the ADFS claim mapper I ship October 8, not September 30. Need one more person this week.",
  },
  {
    id: "m6",
    channelId: "eng-saml",
    authorId: "chris",
    time: "Tue",
    body: "Analytics v2 is the October 3 board demo. I hear you. I do not want to pull from it.",
  },
  {
    id: "m7",
    channelId: "eng-saml",
    authorId: "eliot",
    time: "Wed",
    body: "If we stay the course, Northstar’s Monday review is a live failure. Flagging that in writing.",
  },
  {
    id: "m8",
    channelId: "exec",
    authorId: "jordan",
    time: "08:40",
    body: "Q4 commit sits at $4.1M. Holloway ($640k, Commit) has had no activity in 11 days. No next meeting on the calendar.",
  },
  {
    id: "m9",
    channelId: "exec",
    authorId: "chris",
    time: "08:51",
    body: "Keystone ID announced native SCIM 2.0 this morning. We have shipped that since March. Customers will not know unless we say so.",
  },
  {
    id: "m10",
    channelId: "cs-alerts",
    authorId: "nia",
    time: "11:02",
    body: "Audit export: 41 tickets since Tuesday. CSV truncates at 10k rows. Two enterprise customers, including Northstar’s security team.",
  },
];

export const MAIL: MailThread[] = [
  {
    id: "e1",
    fromId: "maya",
    toLabel: "Priya Shah, Avery Kim",
    subject: "Leave coverage and the Palisade DPA",
    time: "Yesterday",
    preview: "I’ll be out from 22 Sep for twelve weeks. David Rhee will be your point…",
    unread: true,
    body: "Priya, Avery — I’ll be out from 22 September for twelve weeks. David Rhee (CISO) will be your point of contact, though he is in an endpoint RFP at the same time and has not lived in the Palisade sandbox.\n\nThe DPA is the last item I can personally push. If it is not signed before I leave, it will wait on David’s RFP calendar.\n\nI still want this to land. Monday’s review is the last hour I can give you.\n\nMaya Chen\nVP, IT · Northstar Health",
  },
  {
    id: "e2",
    fromId: "samir",
    toLabel: "Priya Shah",
    subject: "Northstar DPA — section 8 redline",
    time: "Yesterday",
    preview: "Counsel redlined subprocessorship. I cannot sign through as-is…",
    unread: true,
    body: "Priya — Northstar’s counsel redlined section 8 (subprocessorship). I cannot sign through as-is. I need Maya or David on a call.\n\nEarliest I have is next Thursday, which is after Maya’s last day. If we want her in the room, it has to be today or tomorrow morning.\n\nSamir",
  },
  {
    id: "e3",
    fromId: "digest",
    toLabel: "Palisade exec",
    subject: "Keystone ID launches native SCIM 2.0",
    time: "08:12",
    preview: "Keystone positions the release against “legacy IAM suites”…",
    body: "Keystone ID launched native SCIM 2.0 provisioning this morning, positioning the release against “legacy IAM suites.” Coverage in The Information and three customer Slack workspaces we monitor.\n\nPalisade has shipped SCIM 2.0 since March. No public comparison note has gone out.",
  },
  {
    id: "e4",
    fromId: "nia",
    toLabel: "Engineering, CS",
    subject: "Audit log export truncating at 10k rows",
    time: "11:18",
    preview: "Shipped Tuesday to unblock Northstar’s security review. It is failing in production.",
    body: "The export we shipped Tuesday to unblock Northstar’s security review truncates at 10,000 rows. Northstar’s tenant is already past that. They will notice on Monday if they have not already.\n\n41 related tickets. Two enterprise customers.\n\nNia",
  },
];

export const DEALS: Deal[] = [
  {
    id: "d-northstar",
    name: "Enterprise SSO + SCIM",
    account: "Northstar Health",
    amount: 2_400_000,
    stage: "commit",
    ownerId: "priya",
    close: "15 Oct",
    nextStep: "Monday security review — champion leaves Friday",
    health: "slip",
  },
  {
    id: "d-holloway",
    name: "Workforce identity",
    account: "Holloway Clinics",
    amount: 640_000,
    stage: "commit",
    ownerId: "jordan",
    close: "30 Sep",
    nextStep: "None scheduled",
    health: "watch",
  },
  {
    id: "d-meridian",
    name: "Bank-grade SSO",
    account: "Meridian Bank",
    amount: 890_000,
    stage: "proposal",
    ownerId: "jordan",
    close: "28 Oct",
    nextStep: "Technical workshop 22 Sep",
    health: "steady",
  },
  {
    id: "d-vale",
    name: "Contractor federation",
    account: "Vale Logistics",
    amount: 1_120_000,
    stage: "qualify",
    ownerId: "priya",
    close: "12 Nov",
    nextStep: "Discovery with security 24 Sep",
    health: "steady",
  },
  {
    id: "d-arcadia",
    name: "District-wide IAM",
    account: "Arcadia Schools",
    amount: 2_100_000,
    stage: "discover",
    ownerId: "priya",
    close: "1 Dec",
    nextStep: "Intro to CIO next week",
    health: "steady",
  },
];

export const ISSUES: Issue[] = [
  {
    id: "i-saml",
    key: "ID-1841",
    title: "ADFS claim mapper for Northstar",
    column: "doing",
    ownerId: "eliot",
    tag: "SAML",
    detail: "Fails on group nested claims. Blocks Monday’s security review.",
    slipped: "8 days",
  },
  {
    id: "i-analytics",
    key: "AN-220",
    title: "Analytics v2 board demo",
    column: "doing",
    ownerId: "chris",
    tag: "Product",
    detail: "Locked for 3 Oct. Two engineers. Source of the staffing bind.",
  },
  {
    id: "i-audit",
    key: "PL-77",
    title: "Audit log CSV export",
    column: "done",
    ownerId: "nia",
    tag: "Export",
    detail: "Shipped Tuesday. Truncates at 10k rows in production.",
  },
  {
    id: "i-scim",
    key: "ID-901",
    title: "SCIM 2.0 comparison note",
    column: "backlog",
    ownerId: "chris",
    tag: "Comms",
    detail: "We already ship what Keystone announced. No customer note exists.",
  },
  {
    id: "i-dpa",
    key: "LG-12",
    title: "Northstar DPA section 8",
    column: "review",
    ownerId: "samir",
    tag: "Legal",
    detail: "Redline on subprocessorship. Needs Maya before Friday.",
  },
];

export const INSIGHTS: Insight[] = [
  {
    id: "northstar-slip",
    kind: "risk",
    confidence: 91,
    whisper: "Northstar is three signals from slipping.",
    headline: "The close depends on a person who leaves Friday.",
    body: "Maya Chen is the only champion. She starts leave Friday. Legal is still holding the DPA. SAML — the actual go-live dependency — slipped eight days. Chat, mail, pipeline, and the board each hold one piece. None of them see the other two.",
    recommendation:
      "A twenty-minute huddle today with Priya, Eliot, and Samir. Decide before Maya leaves: staff SAML this week, or reset the close date in writing.",
    evidence: [
      {
        tool: "chat",
        refId: "m3",
        label: "#northstar · Eliot",
        quote: "I do not have it green by Monday without a second engineer.",
      },
      {
        tool: "mail",
        refId: "e1",
        label: "Maya Chen",
        quote: "If it is not signed before I leave, it will wait on David’s RFP calendar.",
      },
      {
        tool: "crm",
        refId: "d-northstar",
        label: "Northstar Health · $2.4M",
        quote: "Commit · close 15 Oct · champion leaves Friday.",
      },
      {
        tool: "board",
        refId: "i-saml",
        label: "ID-1841",
        quote: "ADFS claim mapper · in progress · slipped 8 days.",
      },
    ],
    scenarios: [
      {
        id: "staff-saml",
        title: "Move two engineers onto SAML this week",
        summary:
          "Analytics v2 slips three weeks. Monday’s review can pass. Maya still in the room.",
        closePct: [78, 84, 89, 91],
        expected: 2_180_000,
        tradeoffs: [
          "Board demo on 3 Oct becomes a narrative, not a live product.",
          "Two Analytics customers wait a cycle.",
        ],
        move: "Eliot takes one Analytics engineer through Friday. Priya books Maya and Samir for tomorrow 9:00.",
      },
      {
        id: "delay-close",
        title: "Keep staffing. Reset close to 4 Nov.",
        summary: "SAML ships without heroics. The champion is gone. A new buyer has to be made.",
        closePct: [78, 64, 51, 41],
        expected: 980_000,
        tradeoffs: [
          "David Rhee has never used the product.",
          "Board already heard 15 Oct — you will owe an explanation either way.",
        ],
        move: "Priya sends Maya a written reset today so the date does not die in her out-of-office.",
      },
    ],
    action: {
      label: "Draft the huddle note",
      tool: "chat",
      channelId: "northstar",
      draft:
        "Need 20 minutes today: Priya, Eliot, Samir. Maya leaves Friday, DPA is unsigned, ADFS is not green. We either staff SAML this week or we reset 15 Oct in writing before she is gone.",
    },
  },
  {
    id: "saml-reallocate",
    kind: "decision",
    confidence: 84,
    whisper: "Analytics can wait. SAML cannot.",
    headline: "Two engineers move close probability more than any email.",
    body: "Eliot is alone on the ADFS mapper. Chris is protecting the 3 Oct demo. Those are the same two people. The Northstar number is larger than the demo. The calendar does not know that.",
    recommendation:
      "Pull one Analytics engineer through Friday. Keep the second on the demo so 3 Oct is still a story. Revisit Monday.",
    evidence: [
      {
        tool: "chat",
        refId: "m5",
        label: "#eng-saml · Eliot",
        quote: "Solo on the ADFS claim mapper I ship October 8, not September 30.",
      },
      {
        tool: "chat",
        refId: "m6",
        label: "#eng-saml · Chris",
        quote: "Analytics v2 is the October 3 board demo.",
      },
      {
        tool: "board",
        refId: "i-analytics",
        label: "AN-220",
        quote: "Locked for 3 Oct. Two engineers.",
      },
    ],
    action: {
      label: "Draft the staffing call",
      tool: "chat",
      channelId: "eng-saml",
      draft:
        "Chris, Eliot — proposing one engineer off Analytics through Friday, second stays on the 3 Oct demo. Northstar’s Monday review is the constraint. I will own the board narrative if the demo is thinner.",
    },
  },
  {
    id: "keystone-scim",
    kind: "opportunity",
    confidence: 76,
    whisper: "Keystone announced a feature Palisade already ships.",
    headline: "The window is this morning, not next week.",
    body: "Keystone ID launched native SCIM 2.0. Palisade has shipped it since March. Three customer rooms are already asking. There is no note, and the comparison ticket is still in the backlog.",
    recommendation:
      "Send a short note to Palisade’s enterprise list today. Lead with what already runs in production, not with Keystone.",
    evidence: [
      {
        tool: "mail",
        refId: "e3",
        label: "Industry desk",
        quote: "Palisade has shipped SCIM 2.0 since March. No public comparison note has gone out.",
      },
      {
        tool: "chat",
        refId: "m9",
        label: "#exec · Chris",
        quote: "Customers will not know unless we say so.",
      },
      {
        tool: "board",
        refId: "i-scim",
        label: "ID-901",
        quote: "SCIM 2.0 comparison note · backlog.",
      },
    ],
    action: {
      label: "Draft the customer note",
      tool: "mail",
      mailId: "e3",
      draft:
        "Subject: Palisade SCIM 2.0, already in production\n\nA competitor announced native SCIM today. Palisade has run SCIM 2.0 since March, including nested-group push and just-in-time deprovision. If you want the one-page comparison for your security team, reply and I will send it this afternoon.",
    },
  },
  {
    id: "audit-export",
    kind: "risk",
    confidence: 68,
    whisper: "The audit export is quietly failing.",
    headline: "The thing built for Monday is already broken.",
    body: "The CSV export shipped Tuesday to unblock Northstar’s security review. It truncates at 10,000 rows. Northstar is past that. They will walk into Monday with an incomplete log — or they already have.",
    recommendation: "Hotfix today. Tell Ren before Northstar finds it in the review.",
    evidence: [
      {
        tool: "chat",
        refId: "m10",
        label: "#cs-alerts · Nia",
        quote:
          "CSV truncates at 10k rows. Two enterprise customers, including Northstar’s security team.",
      },
      {
        tool: "mail",
        refId: "e4",
        label: "Nia Brooks",
        quote: "They will notice on Monday if they have not already.",
      },
      {
        tool: "board",
        refId: "i-audit",
        label: "PL-77",
        quote: "Shipped Tuesday. Truncates at 10k rows in production.",
      },
    ],
    action: {
      label: "Draft the hotfix note",
      tool: "chat",
      channelId: "cs-alerts",
      draft:
        "Nia, Eliot — treating the 10k truncation as a P1 for Northstar’s Monday review. Please confirm tenant row counts and ship a streamed export today. Ren should tell Maya we caught it, not the other way around.",
    },
  },
  {
    id: "holloway-hygiene",
    kind: "decision",
    confidence: 72,
    whisper: "Holloway is Commit with no next step.",
    headline: "A Commit with a blank calendar is a wish.",
    body: "Holloway Clinics is $640k in Commit, close 30 Sep, no next meeting. Eleven days of silence. Jordan flagged it in exec this morning. Forecast still counts it as done.",
    recommendation:
      "Jordan sends a close-plan today or the deal moves to Proposal before Thursday’s forecast lock.",
    evidence: [
      {
        tool: "chat",
        refId: "m8",
        label: "#exec · Jordan",
        quote: "Holloway ($640k, Commit) has had no activity in 11 days.",
      },
      {
        tool: "crm",
        refId: "d-holloway",
        label: "Holloway Clinics · $640k",
        quote: "Commit · close 30 Sep · next step: none scheduled.",
      },
    ],
    action: {
      label: "Draft the close-plan ask",
      tool: "chat",
      channelId: "exec",
      draft:
        "Jordan — Holloway is still in Commit with no next step and eleven days dark. Before Thursday’s lock, either a dated close-plan or we move it to Proposal. I do not want it in the number as a wish.",
    },
  },
];

export const SENSITIVITY_MIN: Record<Sensitivity, number> = {
  quiet: 85,
  balanced: 70,
  alert: 55,
};

export const SENSITIVITY_COPY: Record<Sensitivity, string> = {
  quiet: "Only the sharpest signals",
  balanced: "High-signal, still rare",
  alert: "Surface more, still not a feed",
};

export function money(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${Math.round(n / 1_000)}k`;
  return `$${n}`;
}

export function insightById(id: string) {
  return INSIGHTS.find((i) => i.id === id);
}

export function person(id: string) {
  return PEOPLE[id];
}

export function evidenceForRef(tool: ToolId, refId: string) {
  return INSIGHTS.filter((i) => i.evidence.some((e) => e.tool === tool && e.refId === refId));
}

/**
 * One-line source context for an evidence item — who/when/where it came from,
 * resolved from the world model so components never duplicate business facts.
 */
export function evidenceContext(e: Evidence): string | null {
  if (e.tool === "chat") {
    const m = MESSAGES.find((m) => m.id === e.refId);
    if (!m) return null;
    return `${person(m.authorId)?.name ?? "Unknown"} · ${m.time}`;
  }
  if (e.tool === "mail") {
    const t = MAIL.find((t) => t.id === e.refId);
    if (!t) return null;
    return `${person(t.fromId)?.name ?? "Unknown"} · ${t.time}`;
  }
  if (e.tool === "crm") {
    const d = DEALS.find((d) => d.id === e.refId);
    if (!d) return null;
    return `${d.account} · ${money(d.amount)} · close ${d.close}`;
  }
  const i = ISSUES.find((i) => i.id === e.refId);
  if (!i) return null;
  return `${i.key} · ${person(i.ownerId)?.name ?? "Unknown"} · ${i.column}`;
}
