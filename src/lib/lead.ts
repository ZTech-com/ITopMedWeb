/** Demo request: the rules of the form. */
export const CLINIC_TYPES = ["office", "dental", "lab", "diagnostic", "multi", "inpatient", "other"] as const;
export type ClinicType = (typeof CLINIC_TYPES)[number];
export const PLAN_IDS = ["start", "universal", "premium"] as const;
export type PlanId = (typeof PLAN_IDS)[number];
/** The only plan on sale now. The others are shown dimmed, without a button. */
export const OPEN_PLAN: PlanId = "universal";

export type LeadField = "name" | "phone" | "clinic" | "type";
export interface Lead {
  name: string;
  phone: string;
  clinic: string;
  type: ClinicType;
  plan: PlanId | null;
}

/** The nine digits after +998, whatever way the number was typed or pasted. */
export function phoneDigits(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (raw.trim().startsWith("+")) {
    if ("998".startsWith(d)) return ""; // still typing the country code
    if (d.startsWith("998")) d = d.slice(3);
  }
  // More than nine digits: the country code was typed without the plus.
  if (d.length > 9 && d.startsWith("998")) d = d.slice(3);
  return d.slice(0, 9);
}

export function formatPhone(digits: string): string {
  const p = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)].filter(Boolean);
  return p.length ? `+998 ${p.join(" ")}` : "";
}

/** One line of plain text: no control characters, no line breaks. */
const text = (v: unknown, max: number) =>
  typeof v === "string"
    ? v
        .replace(/[\p{Cc}\p{Cf}]/gu, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, max)
    : "";

export function parseLead(raw: Record<string, unknown>): { lead: Lead; invalid: [] } | { lead: null; invalid: LeadField[] } {
  const name = text(raw.name, 80);
  const clinic = text(raw.clinic, 120);
  const digits = phoneDigits(text(raw.phone, 40));
  const type = CLINIC_TYPES.find((t) => t === raw.type);
  const plan = PLAN_IDS.find((p) => p === raw.plan) ?? null;

  const invalid: LeadField[] = [];
  if (name.length < 2) invalid.push("name");
  // Uzbek mobile and city codes never start with 0 or 1.
  if (!/^[2-9]\d{8}$/.test(digits)) invalid.push("phone");
  if (clinic.length < 2) invalid.push("clinic");
  if (!type) invalid.push("type");
  if (invalid.length || !type) return { lead: null, invalid };
  return { lead: { name, phone: formatPhone(digits), clinic, type, plan }, invalid: [] };
}
