import { deliverLead } from "@/lib/deliver-lead";
import { parseLead } from "@/lib/lead";

const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;
const hits = new Map<string, number[]>();

/** Per-instance limit; put a shared limiter in front if the site ever runs on several servers. */
function tooMany(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now - (v.at(-1) ?? 0) > WINDOW_MS) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const reply = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export async function POST(req: Request) {
  // Only our own pages may post here.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return reply(403, { error: "failed" });

  const body = await req.text();
  if (body.length > 4000) return reply(413, { error: "failed" });
  let raw: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    raw = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { error: "failed" });
  }

  const { lead, invalid } = parseLead(raw);
  if (!lead) return reply(422, { error: "invalid", fields: invalid });

  // Spam: a field people cannot see, and forms completed faster than a person can type.
  // Refused openly rather than with a false "sent", in case a real person is caught.
  if (raw.website || !(Number(raw.elapsed) >= MIN_FILL_MS)) return reply(400, { error: "failed" });

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (tooMany(ip)) return reply(429, { error: "rate" });

  const result = await deliverLead(lead, raw.locale === "ru" ? "ru" : "uz");
  if (result === "sent") return reply(200, { ok: true });
  return reply(result === "unconfigured" ? 503 : 502, { error: result === "unconfigured" ? "unavailable" : "failed" });
}
