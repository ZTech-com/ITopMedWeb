import { Check, Cloud, CalendarCheck, Handshake, Headset, Lock, Printer, ShieldCheck } from "lucide-react";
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
        <ul data-show="" className="mx-auto mt-9 grid max-w-5xl gap-4 lg:mt-11 lg:grid-cols-[1fr_1.3fr_1fr]">
          {p.plans.map((plan, n) =>
            plan.id === OPEN_PLAN ? (
              <li key={plan.id} className="rise max-lg:order-first" style={nth(n)}>
                <div className="lift on-navy navy-light rounded-panel p-6 text-white shadow-screen sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-title">{plan.name}</h3>
                    <span className="rounded-full bg-[#7fe0b3] px-3 py-1 text-xs font-bold text-navy">{p.popular}</span>
                  </div>
                  <p className="mt-1 text-sm text-on-navy">{plan.audience}</p>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-role whitespace-nowrap">{money(plan.price)}</span>
                    <span className="font-semibold">{p.perMonth}</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#7fe0b3]">{p.perDay.replace("{sum}", money(daily(plan.price)))}</p>
                  <ul className="mt-5 space-y-2 border-t border-white/20 pt-5 text-sm">
                    {plan.items.map((x) => (
                      <li key={x} className="flex gap-3">
                        <Check aria-hidden className="mt-0.5 size-4.5 shrink-0 stroke-[2.5] text-[#7fe0b3]" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <a href="#demo" data-plan={plan.id} className="btn btn-white mt-6 w-full">
                    {p.choose}
                  </a>
                  <p className="mt-3 text-center text-xs text-on-navy">
                    {p.year} {money(plan.price * 12)}&nbsp;{p.currency}
                  </p>
                </div>
              </li>
            ) : (
              <li key={plan.id} className="rise lg:py-19" style={nth(n)}>
                <div className="flex h-full flex-col rounded-panel border border-line bg-white/60 p-6 text-muted">
                  <h3 className="text-title">{plan.name}</h3>
                  <p className="mt-1 text-sm lg:min-h-11">{plan.audience}</p>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-title whitespace-nowrap">{money(plan.price)}</span>
                    <span className="text-sm">{p.perMonth}</span>
                  </p>
                  <ul className="mt-4 mb-5 space-y-2 border-t border-line pt-4 text-sm max-lg:hidden">
                    {plan.items.map((x) => (
                      <li key={x} className="flex gap-2.5">
                        <Check aria-hidden className="mt-0.5 size-4.5 shrink-0 text-edge" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto flex items-center gap-2 text-sm font-bold max-lg:pt-4">
                    <Lock aria-hidden className="size-4.5 shrink-0" />
                    {p.closed}
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
        <p className="mt-4 text-center text-xs text-muted max-lg:hidden">{p.note}</p>

        <div data-show="" className="mx-auto mt-4 grid max-w-5xl gap-4 lg:mt-8 lg:grid-cols-2">
          <div className="rise">
            <PlanChooser t={p} />
          </div>
          <div className="rise flex flex-col rounded-panel bg-white p-6 shadow-paper sm:p-7" style={nth(1)}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-title">{p.setup.title}</h3>
              <p className="text-title whitespace-nowrap text-blue">{SETUP_USD}&nbsp;$</p>
            </div>
            <p className="mt-1.5 text-sm text-muted">{p.setup.text}</p>
            <ul className="mt-4 space-y-2">
              {p.setup.items.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 stroke-[2.5] text-leaf" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-3 rounded-control bg-mint px-4 py-3 font-bold text-done">
              <Printer aria-hidden className="size-5.5 shrink-0" />
              {p.setup.gift}
            </p>
            <ul className="mt-6 grid grow content-center gap-x-5 gap-y-3 border-t border-line pt-5 font-semibold max-lg:text-sm sm:max-lg:grid-cols-2">
              {p.promises.map((x, i) => {
                const Icon = PROMISES[i]!;
                return (
                  <li key={x} className="flex items-center gap-2.5">
                    <Icon aria-hidden className="size-5.5 shrink-0 stroke-[1.75] text-blue" />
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
