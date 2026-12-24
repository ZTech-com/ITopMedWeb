import { Check, Minus, ShieldCheck } from "lucide-react";
import type { Dict } from "@/content";
import { nth } from "@/lib/nth";
import { NextStep } from "../next-step";

export function Security({ t }: { t: Dict }) {
  const s = t.security;
  const m = s.matrix;
  return (
    <section id="xavfsizlik" className="section-y bg-sky">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-section">{s.title}</h2>
          <dl className="mt-9 space-y-6">
            {s.points.map((p) => (
              <div key={p.name} className="grid grid-cols-[auto_1fr] gap-x-4">
                <ShieldCheck aria-hidden className="mt-0.5 size-6 text-blue" />
                <dt className="text-title">{p.name}</dt>
                <dd className="col-start-2 mt-1 text-muted">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div data-show="" className="lg:self-center">
          <div className="rise rounded-panel bg-white p-4 shadow-screen min-[375px]:p-5 sm:p-9">
            <table className="w-full table-fixed text-left">
              <caption className="pb-5 text-left text-title">{m.caption}</caption>
              <thead>
                <tr className="align-bottom text-xs max-[319px]:text-[0.5625rem] text-muted sm:text-sm">
                  <th scope="col" className="w-[31%] pb-3 sm:w-[34%] font-medium">
                    {m.who}
                  </th>
                  {m.columns.map((c) => (
                    <th key={c} scope="col" className="pb-3 text-center font-medium max-[374px]:tracking-tighter">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {m.rows.map((r, n) => (
                  <tr key={r.name} className="border-t border-line">
                    <th scope="row" className="py-4 text-sm font-bold max-[374px]:text-xs max-[374px]:tracking-tight sm:text-base">
                      {r.name}
                    </th>
                    {r.access.map((yes, i) => (
                      <td key={m.columns[i]} className="py-4 text-center">
                        {yes ? (
                          <span className="rise mx-auto grid size-9 place-items-center rounded-full bg-mint text-done" style={nth(3 + n * 2)}>
                            <Check aria-hidden className="size-5 stroke-[3]" />
                          </span>
                        ) : (
                          <Minus aria-hidden className="mx-auto size-5 text-edge" />
                        )}
                        <span className="sr-only">{yes ? m.yes : m.no}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 border-t border-line pt-4 text-sm text-muted">{m.note}</p>
          </div>
          <NextStep t={t} text={s.cta} className="mt-7" />
        </div>
      </div>
    </section>
  );
}
