import { Check, Moon, Sun, WifiOff } from "lucide-react";
import type { ReactNode } from "react";
import type { Dict } from "@/content";
import { nth } from "@/lib/nth";
import { Languages, Modules } from "./distinct-live";

const Cell = ({ className = "", children }: { className?: string; children: ReactNode }) => <div className={`flex min-w-0 flex-col justify-between gap-8 rounded-panel p-6 sm:p-9 ${className}`}>{children}</div>;
const Words = ({ name, text, soft = "text-muted" }: { name: string; text: string; soft?: string }) => (
  <div>
    <h3 className="text-title">{name}</h3>
    <p className={`mt-2 ${soft}`}>{text}</p>
  </div>
);

export function Distinct({ t }: { t: Dict }) {
  const d = t.distinct;
  return (
    <section className="section-y bg-ground">
      <div className="wrap">
        <h2 className="max-w-3xl text-section">{d.title}</h2>
        <div className="mt-10 grid gap-4 lg:mt-14 lg:grid-cols-12 lg:gap-5">
          <Cell className="on-navy navy-light text-white lg:col-span-5">
            <ul data-show="" className="text-section">
              {d.packs.items.map((x, i) => (
                <li key={x} className={`rise ${i === d.packs.items.length - 1 ? "text-title! pt-3 text-on-navy" : ""}`} style={nth(i)}>
                  {x}
                </li>
              ))}
            </ul>
            <Words {...d.packs} soft="text-on-navy" />
          </Cell>
          <Cell className="bg-white lg:col-span-7">
            <Words {...d.modules} />
            <Modules m={d.modules} />
          </Cell>
          <Cell className="bg-white lg:col-span-5">
            <Words {...d.languages} />
            <Languages l={d.languages} />
          </Cell>
          <Cell className="bg-white lg:col-span-7">
            <Words {...d.offline} />
            <ol data-show="" className="grid gap-5 sm:grid-cols-3">
              {d.offline.steps.map((s, i) => (
                <li key={s} className="rise relative flex gap-4 sm:block" style={nth(i * 3)}>
                  <span aria-hidden className={`grid size-11 shrink-0 place-items-center rounded-full ${["bg-sand text-amber", "bg-sky text-blue", "bg-mint text-done"][i]}`}>
                    {i === 0 ? <WifiOff className="size-5" /> : i === 1 ? <span className="size-3 rounded-full bg-current" /> : <Check className="size-5 stroke-[3]" />}
                  </span>
                  {i < 2 && <span aria-hidden className="absolute top-5.5 right-0 left-14 border-t-2 border-dashed border-line max-sm:hidden" />}
                  <span className="self-center text-sm font-semibold sm:mt-4 sm:block sm:pr-3">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-sm text-muted">{d.offline.note}</p>
          </Cell>
          <Cell className="bg-white sm:flex-row! sm:items-end lg:col-span-7">
            <Words {...d.print} />
            {/* Paper widths drawn to scale: 58, 80 and 210 mm. */}
            <div aria-hidden className="flex shrink-0 items-start gap-3 text-xs sm:gap-4 font-semibold">
              {["w-9 h-24 sm:w-11", "w-12 h-24 sm:w-15", "w-30 h-30 max-[319px]:w-22 sm:w-38"].map((size, i) => (
                <div key={size}>
                  <div className={`${size} rounded-md bg-ground p-2 shadow-paper`}>
                    <i className="block h-1.5 w-2/3 rounded-full bg-blue" />
                    {[1, 2, 3].map((n) => (
                      <i key={n} className="mt-2 block h-1 rounded-full bg-line" />
                    ))}
                  </div>
                  <p className="mt-2 whitespace-nowrap">{d.print.labels[i]}</p>
                </div>
              ))}
            </div>
          </Cell>
          <Cell className="bg-[linear-gradient(105deg,#fff_50%,var(--color-navy)_50.2%)] max-[319px]:bg-[linear-gradient(105deg,#fff_74%,var(--color-navy)_74.2%)] lg:col-span-5">
            <div aria-hidden className="flex justify-between">
              <Sun className="size-8 text-[#e09a1f]" />
              <Moon className="size-8 text-sky-2 max-[319px]:hidden" />
            </div>
            <div className="max-w-[44%] max-[319px]:max-w-[62%]">
              <h3 className="text-title">{d.theme.name}</h3>
              <p className="mt-2 text-sm text-muted">{d.theme.text}</p>
            </div>
          </Cell>
        </div>
      </div>
    </section>
  );
}
