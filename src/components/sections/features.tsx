import { BellRing, CalendarCheck, FlaskConical, Pill } from "lucide-react";
import type { ReactNode } from "react";
import type { Dict } from "@/content";
import { nth } from "@/lib/nth";
import { NextStep } from "../next-step";

const CASH = [38, 52, 44, 60, 48, 34];
const CARD = [30, 24, 40, 28, 44, 20];
const BEAT = "h30 q6 -10 12 0 h10 l4 5 l7 -52 l7 64 l5 -17 h14 q10 -18 20 0 h31";

function Text({ name, text, light = false, children }: { name: string; text: string; light?: boolean; children?: ReactNode }) {
  return (
    <div>
      <h3 className="text-title">{name}</h3>
      <p className={`mt-2 max-w-xl ${light ? "text-white" : "text-muted"}`}>{text}</p>
      {children}
    </div>
  );
}

/** Adult teeth in FDI numbering, as in the product's dental chart. */
function Teeth() {
  const row = (a: number, b: number) => [...Array.from({ length: 8 }, (_, i) => a * 10 + 8 - i), ...Array.from({ length: 8 }, (_, i) => b * 10 + 1 + i)];
  return (
    <div aria-hidden className="mt-4 grid max-w-md gap-1 text-xs font-semibold text-muted max-[359px]:tracking-tighter max-[319px]:text-[0.625rem]">
      {[row(1, 2), row(4, 3)].map((teeth, r) => (
        <div key={r} className="grid grid-cols-16 gap-0.5">
          {teeth.map((n) => (
            <span key={n} className={`grid h-7 place-items-center rounded ${n === 16 || n === 36 ? "bg-blue text-white" : "bg-sky"}`}>
              {n}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** The parts of the program, each with a small live drawing of what it keeps. */
export function Features({ t }: { t: Dict }) {
  const f = t.features;
  const l = f.live;
  const card = "rise rounded-panel p-6 sm:p-9";
  return (
    <section id="imkoniyatlar" className="section-y">
      <div className="wrap">
        <h2 className="max-w-3xl text-section">{f.title}</h2>
        <p className="mt-4 text-lead text-muted">{f.text}</p>

        <div className="mt-10 grid gap-8 border-t-2 border-navy pt-7 sm:grid-cols-3 lg:mt-14 lg:gap-12">
          {f.core.map((c) => (
            <Text key={c.name} {...c} />
          ))}
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          <div data-show="" className="grid lg:col-span-7">
            <div className={`${card} flex flex-col justify-between gap-8 bg-sky`}>
              <Text {...f.lab} />
              <div aria-hidden className="paper overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 pt-4 text-sm">
                  <strong>{l.ecg}</strong>
                  <span className="flex flex-wrap gap-x-5 text-muted">
                    {l.ecgValues.map(([k, v]) => (
                      <span key={k}>
                        {k} <strong className="text-navy">{v}</strong>
                      </span>
                    ))}
                  </span>
                </div>
                <svg viewBox="0 0 560 120" className="mt-2 block w-full bg-[linear-gradient(#e6eefb_1px,transparent_1px),linear-gradient(90deg,#e6eefb_1px,transparent_1px)] bg-size-[1.125rem_1.125rem]">
                  <path d={`M0 74 ${BEAT} ${BEAT} ${BEAT} ${BEAT}`} pathLength={1} fill="none" stroke="var(--color-blue)" strokeWidth="2.5" strokeLinejoin="round" className="draw" />
                </svg>
              </div>
            </div>
          </div>

          <div data-show="" className="grid lg:col-span-5 lg:row-span-2">
            <div className={`${card} on-navy flex flex-col gap-9 overflow-hidden bg-[linear-gradient(160deg,#1d56dc,#123f9f)] pb-0! text-white`}>
              <Text {...f.portal} light />
              <div aria-hidden className="mx-auto mt-auto w-full max-w-72 rounded-t-[2.25rem] border-[7px] border-b-0 border-navy bg-ground px-4 pt-7 pb-8 text-navy">
                <div className="rounded-2xl bg-white p-5 shadow-paper">
                  <p className="text-sm text-muted">{l.today}</p>
                  <p className="text-role">{t.flow.live.time}</p>
                  <p className="text-sm font-semibold">{t.flow.live.visit}</p>
                </div>
                {(
                  [
                    [FlaskConical, l.ready, "bg-mint text-done"],
                    [Pill, l.medicine, "bg-sky text-blue"],
                    [CalendarCheck, l.book, "bg-sand text-amber"],
                  ] as const
                ).map(([Icon, label, tone], i) => (
                  <p key={label} className="rise mt-3 flex items-center gap-3 rounded-2xl bg-white p-3 text-sm font-semibold shadow-paper" style={nth(4 + i * 2)}>
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full ${tone}`}>
                      <Icon className="size-5" />
                    </span>
                    {label}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div data-show="" className="grid lg:col-span-7">
            <div className={`${card} grid gap-8 bg-mint sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]`}>
              <Text {...f.finance} />
              <div aria-hidden className="paper p-5">
                <p className="text-xs text-muted">{l.chart}</p>
                <div className="mt-4 grid h-36 grid-cols-6 items-end gap-3">
                  {CASH.map((c, i) => (
                    <div key={i} className="grow flex h-full flex-col justify-end gap-0.5" style={nth(i)}>
                      <i className="rounded-t-md bg-blue" style={{ height: `${CARD[i]}%` }} />
                      <i className="rounded-b-md bg-leaf" style={{ height: `${c}%` }} />
                    </div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-6 gap-3 text-center text-xs text-muted">
                  {l.days.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
                <p className="mt-3 flex gap-5 text-xs font-semibold">
                  <span className="flex items-center gap-2">
                    <i className="size-2.5 rounded-full bg-leaf" />
                    {l.cash}
                  </span>
                  <span className="flex items-center gap-2">
                    <i className="size-2.5 rounded-full bg-blue" />
                    {l.card}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div data-show="" className="grid lg:col-span-4">
            <div className={`${card} flex flex-col justify-between gap-8 bg-ground`}>
              <Text {...f.stock} />
              <ul aria-hidden className="space-y-4 text-sm">
                {l.stock.map(([name, level], i) => {
                  const low = Number(level) < 25;
                  return (
                    <li key={name}>
                      <p className="flex justify-between gap-3 font-semibold">
                        {name}
                        {low && <span className="rounded-full bg-sand px-2.5 text-xs leading-6 whitespace-nowrap text-amber">{l.low}</span>}
                      </p>
                      <div className="mt-2 h-2 rounded-full bg-line">
                        <i className={`fill block h-full rounded-full ${low ? "bg-[#e09a1f]" : "bg-leaf"}`} style={{ ...nth(i), width: `${level}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div data-show="" className="grid lg:col-span-4">
            <div className={`${card} flex flex-col justify-between gap-8 bg-ground`}>
              <Text {...f.inpatient} />
              <div aria-hidden className="text-sm">
                <p className="font-semibold">{l.ward}</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <p key={n} className={`rise rounded-control px-3.5 py-2.5 ${n === 3 ? "border-2 border-dashed border-leaf text-done" : "bg-white shadow-paper"}`} style={nth(n)}>
                      <strong className="block">
                        {n}-{l.bed}
                      </strong>
                      <span className={n === 3 ? "" : "text-muted"}>{n === 3 ? l.free : l.day.replace("2", String([2, 5, 0, 1][n - 1]))}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div data-show="" className="grid lg:col-span-4">
            <div className={`${card} flex flex-col justify-between gap-8 bg-sand`}>
              <Text {...f.control} />
              <ul aria-hidden className="space-y-2 text-sm font-semibold">
                {l.alerts.map((a, i) => (
                  <li key={a} className="rise flex items-center gap-3 rounded-control bg-white px-4 py-3 shadow-paper" style={nth(2 + i)}>
                    <BellRing className="size-4.5 shrink-0 text-amber" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-9 lg:mt-16 lg:grid-cols-2">
          <Text {...f.staff}>
            <ul className="mt-4 flex max-w-lg flex-wrap gap-2">
              {f.staff.roles.map((r) => (
                <li key={r} className="rounded-full bg-sky px-4 py-1.5 text-sm font-semibold text-blue-deep">
                  {r}
                </li>
              ))}
            </ul>
          </Text>
          <Text {...f.extras[0]!}>
            <Teeth />
          </Text>
          <Text {...f.extras[1]!} />
          <Text {...f.extras[2]!} />
        </div>
        <NextStep t={t} text={f.cta} className="mt-12" />
      </div>
    </section>
  );
}
