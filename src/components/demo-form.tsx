"use client";

import { CircleCheck, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import type { Dict } from "@/content";
import { CLINIC_TYPES, formatPhone, parseLead, phoneDigits, PLAN_IDS, type Lead, type LeadField, type PlanId } from "@/lib/lead";

interface Props {
  t: Dict["form"];
  planNames: Record<string, string>;
  privacyHref: string;
  /** The chat that receives requests: https://t.me/name */
  telegram: string;
}
const FIELDS: LeadField[] = ["name", "phone", "clinic", "type"];

export function DemoForm({ t, planNames, privacyHref, telegram }: Props) {
  const [message, setMessage] = useState<string | null>(null);
  /** What was typed, so that going back to the form loses nothing. */
  const [typed, setTyped] = useState<Lead | null>(null);
  const [copied, setCopied] = useState(false);
  const [invalid, setInvalid] = useState<LeadField[]>([]);
  const [plan, setPlan] = useState<PlanId | null>(null);
  /** An extra service picked together with the plan, by its name. */
  const [extra, setExtra] = useState("");
  const [phone, setPhone] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Price cards are plain links to #demo; the one that was pressed names its plan.
    const pick = (e: MouseEvent) => {
      const data = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-plan]")?.dataset : undefined;
      const known = PLAN_IDS.find((p) => p === data?.plan);
      if (!known) return;
      setPlan(known);
      setExtra(data?.extra ?? "");
    };
    document.addEventListener("click", pick);
    return () => document.removeEventListener("click", pick);
  }, []);

  useEffect(() => {
    if (message) done.current?.focus();
  }, [message]);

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

  const chat = (text: string) => `${telegram}?text=${encodeURIComponent(text)}`;

  /** Nothing goes through our server: Telegram opens with the message written, and the visitor sends it. */
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { lead, invalid: wrong } = parseLead({ ...Object.fromEntries(new FormData(e.currentTarget)), plan });
    if (!lead) return show(wrong);
    setInvalid([]);
    const m = t.message;
    const text = [
      m.hello,
      "",
      `👤 ${m.name}: ${lead.name}`,
      `📞 ${m.phone}: ${lead.phone}`,
      `🏥 ${m.clinic}: ${lead.clinic}`,
      `🩺 ${m.type}: ${t.types[lead.type]}`,
      ...(lead.plan ? [`⭐ ${m.plan}: ${planNames[lead.plan]}`] : []),
      ...(lead.plan && extra ? [`➕ ${m.extra}: ${extra}`] : []),
    ].join("\n");
    window.open(chat(text), "_blank", "noopener");
    setCopied(false);
    setTyped(lead);
    setMessage(text);
  }

  if (message)
    return (
      <div ref={done} tabIndex={-1} role="status" className="outline-none">
        <CircleCheck aria-hidden className="size-12 text-done" />
        <p className="mt-5 text-title">{t.done}</p>
        <p className="mt-2 text-muted">{t.doneText}</p>
        <p className="mt-6 rounded-panel rounded-bl-md bg-sky p-4 text-sm break-words whitespace-pre-line">{message}</p>
        <a href={chat(message)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 min-h-13 w-full">
          <Send aria-hidden className="size-5" />
          {t.open}
        </a>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <button type="button" className="btn btn-outline px-3" onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => {})}>
            {copied ? t.copied : t.copy}
          </button>
          <button
            type="button"
            className="btn btn-outline px-3"
            onClick={() => setMessage(null)}
          >
            {t.again}
          </button>
        </div>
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
            {t.plan} <strong>{[planNames[plan], extra].filter(Boolean).join(" + ")}</strong>
          </span>
          <button type="button" aria-label={t.planClear} onClick={() => setPlan(null)} className="grid size-11 place-items-center rounded-control text-muted hover:text-navy">
            <X aria-hidden className="size-4.5" />
          </button>
        </p>
      )}
      <div className="mt-5 space-y-4">
        <div>
          {label("name")}
          <input {...props("name")} type="text" autoComplete="name" defaultValue={typed?.name} maxLength={80} onChange={() => clear("name")} />
          {error("name")}
        </div>
        <div>
          {label("phone")}
          <input {...props("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={phone} onChange={onPhone} />
          {error("phone")}
        </div>
        <div>
          {label("clinic")}
          <input {...props("clinic")} type="text" autoComplete="organization" defaultValue={typed?.clinic} maxLength={120} onChange={() => clear("clinic")} />
          {error("clinic")}
        </div>
        <div>
          {label("type")}
          <select {...props("type")} defaultValue={typed?.type ?? ""} onChange={() => clear("type")}>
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
      </div>
      <button type="submit" className="btn btn-primary mt-6 px-3 min-h-13 w-full">
        <Send aria-hidden className="size-5" />
        {t.submit}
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
