"use client";

import { CircleAlert, CircleCheck, LoaderCircle, X } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Dict, Locale } from "@/content";
import { CLINIC_TYPES, formatPhone, parseLead, phoneDigits, PLAN_IDS, type LeadField, type PlanId } from "@/lib/lead";

interface Props {
  locale: Locale;
  t: Dict["form"];
  planNames: Record<string, string>;
  privacyHref: string;
  contacts: { href: string; label: string }[];
}
type Failure = "unavailable" | "rate" | "failed";
const FIELDS: LeadField[] = ["name", "phone", "clinic", "type"];

export function DemoForm({ locale, t, planNames, privacyHref, contacts }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState<Failure | null>(null);
  const [invalid, setInvalid] = useState<LeadField[]>([]);
  const [plan, setPlan] = useState<PlanId | null>(null);
  const [phone, setPhone] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const shownAt = useRef(0);

  useEffect(() => {
    shownAt.current = performance.now();
    // Price cards are plain links to #demo; the one that was pressed names its plan.
    const pick = (e: MouseEvent) => {
      const id = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-plan]")?.dataset.plan : undefined;
      const known = PLAN_IDS.find((p) => p === id);
      if (known) setPlan(known);
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, []);

  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const onPhone = (e: ChangeEvent<HTMLInputElement>) => {
    const el = e.target;
    const caret = el.selectionStart ?? el.value.length;
    const atEnd = caret === el.value.length;
    let digits = phoneDigits(el.value);
    // Backspace over a space or the prefix must still remove something, or the field feels stuck.
    const erasing = (e.nativeEvent as InputEvent).inputType === "deleteContentBackward";
    if (erasing && atEnd && digits && digits === phoneDigits(phone)) digits = digits.slice(0, -1);
    // "+998" on its own stays as typed until the first digit of the number.
    const next = digits ? formatPhone(digits) : el.value.startsWith("+") ? el.value.slice(0, 5) : "";
    const before = el.value.slice(0, caret).replace(/\D/g, "").length;
    setPhone(next);
    clear("phone");
    if (!atEnd)
      requestAnimationFrame(() => {
        let pos = 0;
        for (let n = 0; pos < next.length && n < before; pos++) if (/\d/.test(next[pos]!)) n++;
        el.setSelectionRange(pos, pos);
      });
  };

  const clear = (f: LeadField) => setInvalid((x) => (x.includes(f) ? x.filter((y) => y !== f) : x));
  const show = (fields: LeadField[]) => {
    setInvalid(fields);
    const first = FIELDS.find((f) => fields.includes(f));
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const checked = parseLead(values);
    setFailure(null);
    if (!checked.lead) return show(checked.invalid);
    setInvalid([]);
    setStatus("sending");
    try {
      const r = await fetch("/api/demo", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, plan, locale, elapsed: Math.round(performance.now() - shownAt.current) }),
        signal: AbortSignal.timeout(20_000),
      });
      const body = (await r.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: LeadField[] };
      if (r.ok && body.ok) return setStatus("sent");
      setStatus("idle");
      if (body.error === "invalid" && body.fields) return show(body.fields);
      setFailure(body.error === "rate" || body.error === "unavailable" ? body.error : "failed");
    } catch {
      setStatus("idle");
      setFailure("failed");
    }
  }

  if (status === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="py-6 outline-none">
        <CircleCheck aria-hidden className="size-12 text-done" />
        <p className="mt-5 text-title">{t.success}</p>
        <button
          type="button"
          className="btn btn-outline mt-8"
          onClick={() => {
            setPhone("");
            setPlan(null);
            shownAt.current = performance.now();
            setStatus("idle");
          }}
        >
          {t.again}
        </button>
      </div>
    );

  const props = (f: LeadField) => ({
    id: `demo-${f}`,
    name: f,
    required: true,
    "aria-invalid": invalid.includes(f),
    "aria-describedby": invalid.includes(f) ? `demo-${f}-error` : undefined,
    className: "field mt-1.5",
  });
  const label = (f: LeadField) => (
    <label htmlFor={`demo-${f}`} className="font-bold">
      {t[f]}
    </label>
  );
  const error = (f: LeadField) =>
    invalid.includes(f) && (
      <p id={`demo-${f}-error`} className="mt-1.5 text-sm font-medium text-alert">
        {t.errors[f]}
      </p>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate aria-labelledby="demo-title">
      <h2 id="demo-title" className="text-title">
        {t.title}
      </h2>
      {plan && (
        <p className="mt-4 flex items-center gap-2 rounded-control bg-sky pl-3.5 text-sm">
          <span className="mr-auto">
            {t.plan} <strong>{planNames[plan]}</strong>
          </span>
          <button type="button" aria-label={t.planClear} onClick={() => setPlan(null)} className="grid size-11 place-items-center rounded-control text-muted hover:text-navy">
            <X aria-hidden className="size-4.5" />
          </button>
        </p>
      )}
      <div className="mt-5 space-y-4">
        <div>
          {label("name")}
          <input {...props("name")} type="text" autoComplete="name" maxLength={80} onChange={() => clear("name")} />
          {error("name")}
        </div>
        <div>
          {label("phone")}
          <input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={phone} onChange={onPhone} />
          {error("phone")}
        </div>
        <div>
          {label("clinic")}
          <input {...props("clinic")} type="text" autoComplete="organization" maxLength={120} onChange={() => clear("clinic")} />
          {error("clinic")}
        </div>
        <div>
          {label("type")}
          <select {...props("type")} defaultValue="" onChange={() => clear("type")}>
            <option value="" disabled>
              {t.typePlaceholder}
            </option>
            {CLINIC_TYPES.map((c) => (
              <option key={c} value={c}>
                {t.types[c]}
              </option>
            ))}
          </select>
          {error("type")}
        </div>
        {/* Only robots see and fill this one. */}
        <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="website" />
        </div>
      </div>
      <div role="alert">
        {failure && (
          <div className="mt-5 flex gap-3 rounded-control bg-[#fef3f2] p-4 text-sm">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-alert" />
            <div>
              <p className="font-medium">{t.errors[failure]}</p>
              {contacts.length > 0 && (
                <p className="mt-1">
                  {t.errors.contact}{" "}
                  {contacts.map((c, i) => (
                    <span key={c.href}>
                      {i > 0 && ", "}
                      <a href={c.href} className="font-bold text-blue underline underline-offset-4">
                        {c.label}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
      <button type="submit" aria-disabled={status === "sending"} className="btn btn-primary mt-6 min-h-13 w-full aria-disabled:opacity-80">
        {status === "sending" && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
        {status === "sending" ? t.sending : t.submit}
      </button>
      <p className="mt-4 text-sm text-muted">
        {t.privacy}{" "}
        <a href={privacyHref} className="underline underline-offset-4 hover:text-navy">
          {t.privacyLink}
        </a>
      </p>
    </form>
  );
}
