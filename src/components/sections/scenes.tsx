import type { ReactNode } from "react";
import { Check, Search } from "lucide-react";
import type { Dict } from "@/content";
import { nth } from "@/lib/nth";

type Flow = Dict["flow"];

/** Paper coming out of a printer. */
function Printed({ children }: { children: ReactNode }) {
  return (
    <div className="w-64">
      <div className="relative z-10 h-3.5 rounded-full bg-navy shadow-paper" />
      <div className="-mt-1.5 overflow-clip px-3 pb-8 [overflow-clip-margin:0px]">
        <div className="s-print rounded-b-lg bg-white px-5 pt-7 pb-6 text-center shadow-paper">{children}</div>
      </div>
    </div>
  );
}

function Register({ f }: { f: Flow }) {
  const l = f.live;
  return (
    <div className="w-full max-w-md space-y-3">
      <div className="paper flex min-h-14 items-center gap-3 px-4">
        <Search className="size-5 text-blue" />
        <span className="s-type font-semibold">{f.search}</span>
      </div>
      <div className="s-up paper p-5" style={nth(6)}>
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sky-2 font-bold text-blue-deep">{l.patient.split(" ").map((w) => w[0]).join("")}</span>
          <p className="min-w-0 flex-1">
            <strong className="block">{l.patient}</strong>
            <span className="text-sm text-muted">{l.card}</span>
          </p>
        </div>
        <p className="s-pop mt-4 w-fit rounded-full bg-mint px-3 py-1 text-sm font-semibold text-done" style={nth(9)}>
          {l.known}
        </p>
      </div>
      <div className="s-up paper flex items-center justify-between gap-4 border-l-4 border-blue px-5 py-4" style={nth(11)}>
        <span className="font-semibold">{l.visit}</span>
        <strong className="text-lead">{l.time}</strong>
      </div>
    </div>
  );
}

function Ticket({ f }: { f: Flow }) {
  const l = f.live;
  return (
    <Printed>
      <p className="font-bold">{f.clinic}</p>
      <p className="text-xs text-muted">{f.ticket}</p>
      <p className="my-3 text-section">{l.number}</p>
      <p className="font-semibold">{l.visit}</p>
      <p className="mt-4 border-t border-dashed border-edge pt-4 text-sm text-muted">{l.enter}</p>
      <p className="text-title">{l.time}</p>
    </Printed>
  );
}

function Sheet({ f }: { f: Flow }) {
  const l = f.live;
  return (
    <div className="paper w-full max-w-md px-6 py-6 sm:px-8">
      <p className="flex items-baseline justify-between gap-4 border-b-2 border-blue pb-3">
        <strong className="text-blue">{f.clinic}</strong>
        <span className="text-xs text-muted">{f.sheet}</span>
      </p>
      <p className="s-up mt-4 text-sm text-muted" style={nth(1)}>
        {l.diagnosisLabel}
        <strong className="block text-base text-navy">{l.diagnosis}</strong>
      </p>
      <ul className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
        {l.vitals.map((v, i) => (
          <li key={v} className={`s-pop rounded-full px-3 py-1 ${i ? "bg-sky" : "bg-sand text-amber"}`} style={nth(3 + i)}>
            {v}
          </li>
        ))}
      </ul>
      <p className="s-up mt-5 text-sm text-muted" style={nth(6)}>
        {l.recipeLabel}
      </p>
      <ol className="mt-1 list-inside list-decimal font-semibold">
        {l.recipe.map((r, i) => (
          <li key={r} className="s-up border-b border-line py-2" style={nth(7 + i * 2)}>
            {r}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Lab({ f }: { f: Flow }) {
  return (
    <div className="paper w-full max-w-md px-6 py-6 sm:px-8">
      <p className="font-bold">{f.bloodTest}</p>
      {f.live.tests.map((x, i) => (
        <div key={x.name} className="s-up mt-5 border-t border-line pt-5" style={nth(i * 2)}>
          <p className="flex items-baseline justify-between gap-4 font-semibold">
            {x.name}
            <strong className={`text-title ${x.high ? "text-alert" : ""}`}>{x.value}</strong>
          </p>
          <div className="relative mt-3 h-2 rounded-full bg-[linear-gradient(90deg,var(--color-line)_20%,#8fd3b3_20%_70%,var(--color-line)_70%)]">
            <i className={`s-slide absolute -top-1.5 size-5 -translate-x-1/2 rounded-full border-4 border-white shadow-paper ${x.high ? "bg-alert" : "bg-leaf"}`} style={{ ...nth(i), left: `${x.at}%` }} />
          </div>
          <p className="mt-3 flex justify-between gap-4 text-sm">
            <span className="text-muted">{x.norm}</span>
            <span className={`font-semibold ${x.high ? "text-alert" : "text-done"}`}>{x.mark}</span>
          </p>
        </div>
      ))}
    </div>
  );
}

function Receipt({ f }: { f: Flow }) {
  const l = f.live;
  return (
    <Printed>
      <p className="font-bold">{f.clinic}</p>
      <p className="text-xs text-muted">{f.receipt}</p>
      <dl className="mt-4 space-y-2 border-y border-dashed border-edge py-4 text-left text-xs">
        {l.bill.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3">
            <dt>{k}</dt>
            <dd className="font-semibold whitespace-nowrap">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-title whitespace-nowrap">{l.total}</p>
      <p className="mt-1 text-xs text-muted">{l.method}</p>
      <p className="s-stamp mx-auto mt-4 flex w-fit -rotate-3 items-center gap-1.5 rounded-lg border-2 border-done px-3 py-1 font-bold text-done">
        <Check className="size-4.5 stroke-[3]" />
        {l.totalLabel}
      </p>
    </Printed>
  );
}

export const SCENES = [Register, Ticket, Sheet, Lab, Receipt];
