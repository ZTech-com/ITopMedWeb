import { Check, Cloud, CalendarCheck, Handshake, Headset, Lock, ShieldCheck } from "lucide-react";
import type { Dict } from "@/content";
import { OPEN_PLAN } from "@/lib/lead";
import { nth } from "@/lib/nth";
import { money, SETUP_USD } from "@/lib/prices";
import { PlanChooser } from "../plan-chooser";

/** A thirtieth of the month, rounded up to a hundred so it never promises less than it costs. */
const daily = (month: number) => Math.ceil(month / 30 / 100) * 100;
const PROMISES = [Cloud, ShieldCheck, Headset, CalendarCheck, Handshake];

export function Pricing({ t }: { t: Dict }) {
  const p = t.pricing;
  return (
    <section id="narxlar" className="section-y bg-ground">
      <div className="wrap">
        <div className="lg:text-center">
          <h2 className="text-section">{p.title}</h2>
          <p className="mt-4 max-w-xl text-lead text-muted lg:mx-auto">{p.text}</p>
        </div>
        <ul data-show="" className="mt-12 grid items-center gap-5 lg:mt-14 lg:grid-cols-[1fr_1.9fr_1fr]">
          {p.plans.map((plan, n) =>
            plan.id === OPEN_PLAN ? (
              <li key={plan.id} className="rise max-lg:order-first" style={nth(n)}>
                <div className="lift on-navy navy-light flex flex-col rounded-panel p-6 text-white shadow-screen sm:p-9">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-title">{plan.name}</h3>
                    <span className="rounded-full bg-[#7fe0b3] px-3 py-1 text-xs font-bold text-navy">{p.popular}</span>
                  </div>
                  <p className="mt-1.5 text-on-navy">{plan.audience}</p>
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
                    <div>
                      <p className="text-role whitespace-nowrap">{money(plan.price)}</p>
                      <p className="mt-1 font-semibold">{p.perMonth}</p>
                    </div>
                    <p className="rounded-control bg-white/12 px-3 py-1.5 text-sm font-semibold text-[#7fe0b3]">{p.perDay.replace("{sum}", money(daily(plan.price)))}</p>
                  </div>
                  <dl className="mt-6 border-y border-white/20 text-sm">
                    <div className="flex flex-wrap justify-between gap-x-4 py-3">
                      <dt className="text-on-navy">{p.year}</dt>
                      <dd className="font-semibold whitespace-nowrap">
                        {money(plan.price * 12)}&nbsp;{p.currency}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-6 font-bold">{p.gain}</p>
                  <ul className="mt-4 mb-8 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
                    {plan.items.map((x) => (
                      <li key={x} className="flex gap-3">
                        <Check aria-hidden className="mt-0.5 size-5 shrink-0 stroke-[2.5] text-[#7fe0b3]" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <a href="#demo" data-plan={plan.id} className="btn btn-white w-full">
                    {p.choose}
                  </a>
                </div>
              </li>
            ) : (
              <li key={plan.id} className="rise" style={nth(n)}>
                <div className="rounded-panel border border-dashed border-edge p-6 text-muted">
                  <h3 className="text-title">{plan.name}</h3>
                  <p className="mt-1.5 text-sm">{plan.audience}</p>
                  <p className="mt-4 text-title whitespace-nowrap">{money(plan.price)}</p>
                  <p className="text-sm">{p.perMonth}</p>
                  <ul className="mt-5 space-y-2 text-sm max-lg:hidden">
                    {plan.items.map((x) => (
                      <li key={x} className="flex gap-2.5">
                        <Check aria-hidden className="mt-0.5 size-4.5 shrink-0 text-edge" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 flex items-center justify-center gap-2 rounded-control bg-line/60 px-3 py-3 text-center text-sm font-bold">
                    <Lock aria-hidden className="size-4.5 shrink-0" />
                    {p.closed}
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
        <p className="mt-6 text-sm text-muted max-lg:hidden lg:text-center">{p.note}</p>

        <div data-show="" className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2">
          <div className="rise">
            <PlanChooser t={p} />
          </div>
          <div className="grid gap-5 lg:grid-rows-[auto_1fr]">
            <div className="rise rounded-panel bg-white p-6 shadow-paper sm:p-8" style={nth(1)}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="text-title">{p.setup.title}</h3>
                <p className="text-title whitespace-nowrap text-blue">{SETUP_USD}&nbsp;$</p>
              </div>
              <p className="mt-2 text-muted">{p.setup.text}</p>
              <ul className="mt-5 space-y-2.5">
                {p.setup.items.map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 stroke-[2.5] text-leaf" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="rise grid content-center gap-x-6 gap-y-3 rounded-panel bg-white p-6 text-sm font-bold shadow-paper sm:grid-cols-2 sm:px-8 lg:grid-cols-1 lg:gap-y-4 lg:text-base" style={nth(2)}>
              {p.promises.map((x, i) => {
                const Icon = PROMISES[i]!;
                return (
                  <li key={x} className="flex items-center gap-3">
                    <Icon aria-hidden className="size-6 shrink-0 stroke-[1.75] text-blue" />
                    {x}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
