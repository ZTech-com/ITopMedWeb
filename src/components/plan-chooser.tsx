"use client";

import { useState } from "react";
import type { Dict } from "@/content";
import type { PlanId } from "@/lib/lead";
import { EXTRA_UZS, money, SETUP_USD } from "@/lib/prices";

type Need = keyof Dict["pricing"]["chooser"]["needs"];
const NEEDS: Need[] = ["lab", "money", "ward", "app", "bot"];

/** The smallest plan that covers the needs. The director's app is part of Premium, which costs less than buying it apart. */
const planFor = (needs: Need[]): PlanId => (needs.includes("ward") || needs.includes("app") ? "premium" : needs.includes("lab") || needs.includes("money") ? "universal" : "start");

export function PlanChooser({ t }: { t: Dict["pricing"] }) {
  const c = t.chooser;
  const [needs, setNeeds] = useState<Need[]>([]);
  const plan = t.plans.find((p) => p.id === planFor(needs))!;
  const bot = needs.includes("bot");

  return (
    <div id="tanlov" className="flex h-full flex-col rounded-panel bg-white p-6 shadow-paper sm:p-8">
      <fieldset>
        <legend className="text-title">{c.title}</legend>
        <p className="mt-2 text-muted">{c.text}</p>
        <div className="mt-5 grid gap-2.5">
          {NEEDS.map((n) => (
            <label
              key={n}
              className="flex min-h-13 cursor-pointer items-center gap-3 rounded-control border border-line px-4 py-2.5 font-semibold transition-colors duration-150 hover:border-blue has-checked:border-blue has-checked:bg-sky"
            >
              <input
                type="checkbox"
                className="size-5 shrink-0 accent-blue"
                checked={needs.includes(n)}
                onChange={(e) => {
                  const on = e.target.checked;
                  setNeeds((x) => (on ? [...x, n] : x.filter((y) => y !== n)));
                }}
              />
              {c.needs[n]}
            </label>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">{c.base}</p>
      </fieldset>
      <div className="mt-auto pt-6">
        <output className="block rounded-control bg-sky p-5">
          <span className="block text-sm text-muted">{c.result}</span>
          <strong className="block text-title">{plan.name}</strong>
          <span className="mt-3 flex flex-wrap justify-between gap-x-4 text-sm">
            <span className="text-muted">{c.monthly}</span>
            <strong>
              {money(plan.price)}&nbsp;{t.currency}
            </strong>
          </span>
          <span className="mt-1.5 flex flex-wrap justify-between gap-x-4 text-sm">
            <span className="text-muted">{c.once}</span>
            <strong>
              {SETUP_USD}&nbsp;${bot && ` + ${money(EXTRA_UZS)}\u00a0${t.currency}`}
            </strong>
          </span>
        </output>
        <a href="#demo" data-plan={plan.id} data-extra={bot ? t.extras.bot.name : undefined} className="btn btn-primary mt-4 w-full px-3 max-sm:text-sm max-sm:whitespace-normal">
          {c.cta}
        </a>
      </div>
    </div>
  );
}
