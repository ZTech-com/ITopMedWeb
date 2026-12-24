import { Check } from "lucide-react";
import type { Dict } from "@/content";
import { nth } from "@/lib/nth";

const money = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
/** A thirtieth of the month, rounded up to a hundred so it never promises less than it costs. */
const daily = (month: number) => Math.ceil(month / 30 / 100) * 100;
const MAIN = "pro";

export function Pricing({ t }: { t: Dict }) {
  const p = t.pricing;
  return (
    <section id="narxlar" className="section-y bg-ground">
      <div className="wrap">
        <div className="lg:text-center">
          <h2 className="text-section">{p.title}</h2>
          <p className="mt-4 max-w-xl text-lead text-muted lg:mx-auto">{p.text}</p>
        </div>
        <ul data-show="" className="mt-12 grid items-stretch gap-5 lg:mt-18 lg:grid-cols-3">
          {p.plans.map((plan, n) => {
            const main = plan.id === MAIN;
            const soft = main ? "text-on-navy" : "text-muted";
            return (
              <li key={plan.id} className={`rise grid ${main ? "lg:-my-5" : ""}`} style={nth(n)}>
                <div className={`lift flex flex-col rounded-panel p-6 sm:p-8 ${main ? "on-navy navy-light text-white shadow-screen lg:py-13" : "bg-white shadow-paper"}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-title">{plan.name}</h3>
                    {main && <span className="rounded-full bg-[#7fe0b3] px-3 py-1 text-xs font-bold text-navy">{p.popular}</span>}
                  </div>
                  <p className={`mt-1.5 lg:min-h-14 ${soft}`}>{plan.audience}</p>
                  <p className="mt-5 text-role whitespace-nowrap">{money(plan.price)}</p>
                  <p className="mt-1 font-semibold">{p.perMonth}</p>
                  <p className={`mt-4 w-fit rounded-control px-3 py-1.5 text-sm font-semibold ${main ? "bg-white/12 text-[#7fe0b3]" : "bg-mint text-done"}`}>{p.perDay.replace("{sum}", money(daily(plan.price)))}</p>
                  <dl className={`mt-6 divide-y border-y text-sm ${main ? "divide-white/20 border-white/20" : "divide-line border-line"}`}>
                    {[
                      [p.limit, plan.limit],
                      [p.setup, plan.setup],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-3">
                        <dt className={soft}>{k}</dt>
                        <dd className="text-right font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 font-bold">{plan.lead}</p>
                  <ul className="mt-3 mb-8 space-y-2.5">
                    {plan.items.map((x) => (
                      <li key={x} className="flex gap-3">
                        <Check aria-hidden className={`mt-1 size-5 shrink-0 stroke-[2.5] ${main ? "text-[#7fe0b3]" : "text-leaf"}`} />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <a href="#demo" data-plan={plan.id} aria-label={`${t.common.demo}: ${plan.name}`} className={`btn mt-auto w-full ${main ? "btn-white" : "btn-outline"}`}>
                    {t.common.demo}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-muted lg:mt-11 lg:text-center">{p.note}</p>
      </div>
    </section>
  );
}
