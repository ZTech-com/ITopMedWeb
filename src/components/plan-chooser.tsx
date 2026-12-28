"use client";

import { useState } from "react";
import type { Dict } from "@/content";
import { OPEN_PLAN } from "@/lib/lead";
import { EXTRA_UZS, money, SETUP_USD } from "@/lib/prices";

type Extra = "bot" | "app";
const EXTRAS: Extra[] = ["bot", "app"];

/** What the clinic pays: the open plan, the setup and the extras it marks. */
export function PlanChooser({ t }: { t: Dict["pricing"] }) {
  const c = t.chooser;
  const [picked, setPicked] = useState<Extra[]>([]);
  const plan = t.plans.find((p) => p.id === OPEN_PLAN)!;
  const chosen = EXTRAS.filter((x) => picked.includes(x));

  return (
    <div id="tanlov" className="flex h-full flex-col rounded-panel bg-white p-6 shadow-paper sm:p-8">
      <fieldset>
        <legend className="text-title">{c.title}</legend>
        <p className="mt-2 text-muted">{c.text}</p>
        <div className="mt-5 grid gap-2.5">
          {EXTRAS.map((n) => (
            <label
              key={n}
              className="flex min-h-13 cursor-pointer flex-wrap items-center gap-x-3 rounded-control border border-line px-4 py-2.5 font-semibold transition-colors duration-150 hover:border-blue has-checked:border-blue has-checked:bg-sky"
            >
              <input
                type="checkbox"
                className="size-5 shrink-0 accent-blue"
                checked={picked.includes(n)}
                onChange={(e) => {
                  const on = e.target.checked;
                  setPicked((x) => (on ? [...x, n] : x.filter((y) => y !== n)));
                }}
              />
              <span className="min-w-36 flex-1">
                {t.extras[n].name}
                <span className="block text-sm font-normal text-muted">{t.extras[n].text}</span>
              </span>
              <span className="text-sm whitespace-nowrap">
                +{money(EXTRA_UZS)}&nbsp;{t.currency}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">{c.base}</p>
      </fieldset>
      <div className="mt-auto pt-6">
        <output className="block rounded-control bg-sky p-5">
          <span className="block text-sm text-muted">{c.result}</span>
          <strong className="block text-title">{[plan.name, ...chosen.map((x) => t.extras[x].name)].join(" + ")}</strong>
          <span className="mt-3 flex flex-wrap justify-between gap-x-4 text-sm">
            <span className="text-muted">{c.monthly}</span>
            <strong>
              {money(plan.price)}&nbsp;{t.currency}
            </strong>
          </span>
          <span className="mt-1.5 flex flex-wrap justify-between gap-x-4 text-sm">
            <span className="text-muted">{c.once}</span>
            <strong>
              {SETUP_USD}&nbsp;${chosen.length > 0 && ` + ${money(EXTRA_UZS * chosen.length)}\u00a0${t.currency}`}
            </strong>
          </span>
        </output>
        <a href="#demo" data-plan={plan.id} data-extra={chosen.map((x) => t.extras[x].name).join(", ") || undefined} className="btn btn-primary mt-4 w-full px-3 max-sm:text-sm max-sm:whitespace-normal">
          {c.cta}
        </a>
      </div>
    </div>
  );
}
