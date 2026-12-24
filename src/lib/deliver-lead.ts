import "server-only";
import { uz } from "@/content/uz";
import type { Lead } from "./lead";

const TIMEOUT_MS = 8000;
const env = (k: string) => (process.env[k] ?? "").trim();

const lines = (lead: Lead, locale: string) => [
  "ITop Med — yangi demo so‘rovi",
  "",
  `Ism: ${lead.name}`,
  `Telefon: ${lead.phone}`,
  `Klinika: ${lead.clinic}`,
  `Turi: ${uz.form.types[lead.type]}`,
  ...(lead.plan ? [`Tarif: ${lead.plan.toUpperCase()}`] : []),
  `Sayt tili: ${locale}`,
];

async function toTelegram(text: string, token: string, chatId: string) {
  // Plain text on purpose (no parse_mode): nothing a visitor types can become markup.
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!r.ok) throw new Error(`telegram ${r.status}`);
}

async function toEmail(text: string, subject: string, key: string, from: string, to: string) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ from, to: to.split(",").map((x) => x.trim()), subject, text }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!r.ok) throw new Error(`email ${r.status}`);
}

/** Our own server, once it exists: receives the request as JSON and answers 2xx when it has been stored. */
async function toBackend(lead: Lead, locale: string, url: string) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: lead.name, phone: lead.phone, clinic: lead.clinic, type: lead.type, plan: lead.plan ?? null, locale }),
    redirect: "error",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!r.ok) throw new Error(`backend ${r.status}`);
}

/** "sent" only when at least one configured channel has really accepted the request. */
export async function deliverLead(lead: Lead, locale: string): Promise<"sent" | "failed" | "unconfigured"> {
  const text = lines(lead, locale).join("\n");
  const jobs: Promise<void>[] = [];
  const [token, chat] = [env("TELEGRAM_BOT_TOKEN"), env("TELEGRAM_CHAT_ID")];
  if (token && chat) jobs.push(toTelegram(text, token, chat));
  const [key, to, from] = [env("RESEND_API_KEY"), env("DEMO_EMAIL_TO"), env("DEMO_EMAIL_FROM")];
  if (key && to && from) jobs.push(toEmail(text, `Demo so‘rovi: ${lead.clinic}`, key, from, to));
  const backend = env("DEMO_REQUEST_API_URL");
  if (backend) jobs.push(toBackend(lead, locale, backend));

  if (!jobs.length) {
    console.error("[demo] No delivery channel is configured (see .env.example).");
    return "unconfigured";
  }
  const results = await Promise.allSettled(jobs);
  // Reasons are logged without the token (it is part of the Telegram URL) and without the visitor's data.
  for (const r of results) if (r.status === "rejected") console.error("[demo] delivery failed:", r.reason instanceof Error ? r.reason.message.replace(token || "\0", "***") : "unknown");
  return results.some((r) => r.status === "fulfilled") ? "sent" : "failed";
}
