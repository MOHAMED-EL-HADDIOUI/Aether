import { createServerFn } from "@tanstack/react-start";

const WORLD = `Palisade is a B2B identity company. Avery Kim (CEO) is deciding this week.
Northstar Health is a $2.4M Commit deal closing 15 Oct. Champion Maya Chen leaves Friday 22 Sep for 12 weeks. CISO David Rhee has never used the product.
SAML ADFS claim mapper (Eliot Voss, solo) slipped 8 days and will fail Monday's security review without a second engineer.
Analytics v2 board demo is 3 Oct (Chris Lang, two engineers) — the staffing conflict.
Legal DPA section 8 is redlined; Samir Ali needs Maya before Friday.
Audit CSV export shipped Tuesday truncates at 10k rows; Northstar is past that.
Keystone ID (competitor) announced SCIM 2.0; Palisade has shipped it since March.
Holloway Clinics is $640k Commit with no next meeting, 11 days silent.
Q4 commit $4.1M.`;

export type ModeledPath = {
  title: string;
  verdict: string;
  closePct: number;
  expected: string;
  tradeoffs: string[];
  move: string;
};

export const modelCustomPath = createServerFn({ method: "POST" })
  .validator((input: { question: string }) => {
    const question = (input?.question ?? "").trim().slice(0, 400);
    return { question };
  })
  .handler(
    async ({ data }): Promise<{ ok: true; path: ModeledPath } | { ok: false; error: string }> => {
      const apiKey = process.env.XAI_API_KEY;
      if (!apiKey) return { ok: false, error: "Aether cannot model this here." };
      if (!data.question) return { ok: false, error: "Describe a path first." };

      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        // Never hang the panel on a stalled provider — the local what-if
        // engine (`src/lib/what-if.ts`) covers the offline path instead.
        signal: AbortSignal.timeout(20_000),
        body: JSON.stringify({
          model: "grok-4.5",
          temperature: 0.4,
          max_tokens: 500,
          messages: [
            {
              role: "system",
              content: `You are Aether, a quiet decision layer. Model one alternative path for Palisade. Be specific and sober. No hype, no emoji. ${WORLD}
Reply with JSON only:
{"title":"short title","verdict":"2 sentences","closePct":0-100 integer for Northstar close probability,"expected":"dollar string like $1.6M","tradeoffs":["...","..."],"move":"one concrete next action"}`,
            },
            { role: "user", content: data.question },
          ],
        }),
      });

      if (!res.ok) return { ok: false, error: "Aether could not reach a model." };

      const body = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = body.choices?.[0]?.message?.content ?? "";
      const jsonStart = text.indexOf("{");
      const jsonEnd = text.lastIndexOf("}");
      if (jsonStart < 0 || jsonEnd < 0)
        return { ok: false, error: "Aether returned an unreadable model." };

      try {
        const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1)) as ModeledPath;
        if (!parsed.title || !parsed.verdict) {
          return { ok: false, error: "Aether returned an unreadable model." };
        }
        return {
          ok: true,
          path: {
            title: String(parsed.title).slice(0, 80),
            verdict: String(parsed.verdict).slice(0, 400),
            closePct: Math.max(0, Math.min(100, Number(parsed.closePct) || 0)),
            expected: String(parsed.expected ?? "—").slice(0, 20),
            tradeoffs: (Array.isArray(parsed.tradeoffs) ? parsed.tradeoffs : [])
              .slice(0, 3)
              .map((t) => String(t).slice(0, 160)),
            move: String(parsed.move ?? "").slice(0, 240),
          },
        };
      } catch {
        return { ok: false, error: "Aether returned an unreadable model." };
      }
    },
  );
