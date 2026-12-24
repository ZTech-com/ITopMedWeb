"use client";

import { Check } from "lucide-react";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Dict, Locale } from "@/content";
import type { ScreenName } from "@/lib/screens";
import { NextStep } from "../next-step";
import { BrowserFrame, PhoneFrame } from "../screen";

/** Four people, four real screens, one at a time. */
export function Roles({ locale, t }: { locale: Locale; t: Dict }) {
  const r = t.roles;
  const [at, setAt] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const move = (e: KeyboardEvent) => {
    const last = r.items.length - 1;
    const next = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + r.items.length) % r.items.length;
    setAt(i);
    tabs.current?.querySelectorAll<HTMLElement>('[role="tab"]')[i]?.focus();
  };
  return (
    <section id="rollar" className="on-navy navy-light section-y overflow-clip text-white">
      <div className="wrap">
        <h2 className="max-w-4xl text-section">{r.title}</h2>
        <p className="mt-4 text-lead text-on-navy">{r.text}</p>
        <div ref={tabs} role="tablist" aria-label={r.tabsLabel} onKeyDown={move} style={{ "--at": at, "--col": at % 2, "--row": Math.floor(at / 2) } as CSSProperties} className="relative mt-9 grid grid-cols-2 rounded-[18px] bg-white/10 p-1.5 sm:inline-grid sm:grid-cols-4">
          <span aria-hidden className="pill rounded-control bg-white" />
          {r.items.map((i, n) => (
            <button key={i.id} type="button" role="tab" id={`role-${i.id}`} aria-selected={n === at} aria-controls="role-panel" tabIndex={n === at ? 0 : -1} onClick={() => setAt(n)} className={`relative min-h-12 rounded-control px-4 leading-tight font-bold max-[359px]:px-2 max-[359px]:text-sm transition-colors duration-300 sm:px-7 ${n === at ? "text-navy" : "text-white hover:text-sky-2"}`}>
              {i.name}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="role-panel" aria-labelledby={`role-${r.items[at]!.id}`} className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] lg:gap-14">
          {/* Every description keeps its place, so choosing a person never moves the page. */}
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)]">
            {r.items.map((i, n) => (
              <div key={i.id} className={`role-text [grid-area:1/1] ${n === at ? "" : "invisible"}`}>
                <p className="text-title">{i.benefit}</p>
                <ul className="mt-6 space-y-3 text-on-navy">
                  {i.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-leaf/25 text-[#7fe0b3]">
                        <Check aria-hidden className="size-4 stroke-[3]" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div data-show="" className="grid min-w-0 grid-cols-[minmax(0,1fr)] reach">
            {r.items.map((i, n) => (
              <div key={i.id} className={`role-shot ${n === at ? "" : "invisible"}`}>
                <div className="rise">
                  <BrowserFrame locale={locale} name={i.id as ScreenName} alt={i.alt} sizes="(width >= 80rem) 54rem, 94vw" className="max-sm:hidden" />
                  <PhoneFrame locale={locale} name={`${i.id}-phone` as ScreenName} alt={i.alt} sizes="18rem" crop="aspect-[754/1200]" className="mx-auto w-full max-w-72 border-navy-2 sm:hidden" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <NextStep t={t} text={r.cta} className="mt-12" />
      </div>
    </section>
  );
}
