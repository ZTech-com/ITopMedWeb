import { Check, Cloud, CalendarCheck, Handshake, Headset, Send, ShieldCheck, Smartphone } from "lucide-react";
import type { Dict } from "@/content";
import type { PlanId } from "@/lib/lead";
import { nth } from "@/lib/nth";
import { EXTRA_UZS, money, SETUP_USD } from "@/lib/prices";
import { PlanChooser } from "../plan-chooser";

/** A thirtieth of the month, rounded up to a hundred so it never promises less than it costs. */
const daily = (month: number) => Math.ceil(month / 30 / 100) * 100;
const MAIN: PlanId = "universal";
const PROMISES = [Cloud, ShieldCheck, Headset, CalendarCheck, Handshake];

export function Pricing({ t }: { t: Dict }) {
  const p = t.pricing;
  /** What the main plan costs above the first one, a day. */
  const step = daily(p.plans[1]!.price - p.plans[0]!.price);
  return (
    <section id="narxlar" className="section-y bg-ground">
      <div className="wrap">
        <div className="lg:text-center">
          <h2 className="text-section">{p.title}</h2>
          <p className="mt-4 max-w-xl text-lead text-muted lg:mx-auto">{p.text}</p>
        </div>
        <ul data-show="" className="mt-12 grid items-stretch gap-5 lg:mt-18 lg:grid-cols-3">
          {p.plans.map((plan, n) => {
            const id = plan.id as PlanId;
            const main = id === MAIN;
            const soft = main ? "text-on-navy" : "text-muted";
            return (
              <li key={plan.id} className={`rise grid ${main ? "max-lg:order-first lg:-my-5" : ""}`} style={nth(n)}>
                <div className={`lift flex flex-col rounded-panel p-6 sm:p-8 ${main ? "on-navy navy-light text-white shadow-screen lg:py-13" : "bg-white shadow-paper"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-title">{plan.name}</h3>
                    {main && <span className="rounded-full bg-[#7fe0b3] px-3 py-1 text-xs font-bold text-navy">{p.popular}</span>}
                  </div>
                  <p className={`mt-1.5 lg:min-h-14 ${soft}`}>{plan.audience}</p>
                  <p className="mt-5 text-role whitespace-nowrap">{money(plan.price)}</p>
                  <p className="mt-1 font-semibold">{p.perMonth}</p>
                  <p className={`mt-4 w-fit rounded-control px-3 py-1.5 text-sm font-semibold ${main ? "bg-white/12 text-[#7fe0b3]" : "bg-mint text-done"}`}>{p.perDay.replace("{sum}", money(daily(plan.price)))}</p>
                  <p className="mt-3 text-sm font-semibold">{p.gain[id].replace("{step}", money(step)).replace("{app}", money(EXTRA_UZS))}</p>
                  <dl className={`mt-6 border-y text-sm ${main ? "border-white/20" : "border-line"}`}>
                    <div className="flex flex-wrap justify-between gap-x-4 py-3">
                      <dt className={soft}>{p.year}</dt>
                      <dd className="font-semibold whitespace-nowrap">
                        {money(plan.price * 12)}&nbsp;{p.currency}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-6 font-bold">{p.lead}</p>
                  <ul className="mt-3 mb-8 space-y-2.5">
                    {plan.items.map((x) => (
                      <li key={x} className="flex gap-3">
                        <Check aria-hidden className={`mt-1 size-5 shrink-0 stroke-[2.5] ${main ? "text-[#7fe0b3]" : "text-leaf"}`} />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <a href="#demo" data-plan={plan.id} className={`btn mt-auto w-full ${main ? "btn-white" : "btn-outline"}`}>
                    {p.choose[id]}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-muted lg:mt-11 lg:text-center">{p.note}</p>

        <div data-show="" className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2">
          <div className="rise">
            <PlanChooser t={p} />
          </div>
          <div className="grid gap-5 lg:grid-rows-[auto_auto_1fr]">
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
            <div className="rise rounded-panel bg-white p-6 shadow-paper sm:p-8" style={nth(2)}>
              <h3 className="text-title">{p.extras.title}</h3>
              <ul className="mt-3 divide-y divide-line">
                {[
                  { ...p.extras.bot, Icon: Send },
                  { ...p.extras.app, Icon: Smartphone },
                ].map(({ name, text, Icon }) => (
                  <li key={name} className="flex gap-4 py-4 last:pb-0">
                    <Icon aria-hidden className="mt-0.5 size-6 shrink-0 text-blue" />
                    <div className="grow">
                      <div className="flex flex-wrap justify-between gap-x-4 font-bold">
                        <h4>{name}</h4>
                        <p className="whitespace-nowrap">
                          {money(EXTRA_UZS)}&nbsp;{p.currency}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="rise grid content-center gap-x-6 gap-y-3 rounded-panel bg-white p-6 text-sm font-bold shadow-paper sm:grid-cols-2 sm:px-8" style={nth(3)}>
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
