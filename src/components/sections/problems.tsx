import { CircleCheck } from "lucide-react";
import type { Dict } from "@/content";
import { nth } from "@/lib/nth";

export function Problems({ t }: { t: Dict }) {
  const p = t.problems;
  return (
    <section className="section-y wrap grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] lg:gap-16">
      <div>
        <h2 className="text-section">{p.title}</h2>
        <p className="mt-5 max-w-md text-lead text-muted">{p.text}</p>
      </div>
      <ul data-show="" className="grid gap-x-12 sm:grid-cols-2">
        {p.items.map((i, n) => (
          <li key={i.problem} className="rise border-t border-line py-6" style={nth(n)}>
            <h3 className="text-lead font-bold">
              <span className="sr-only">{p.now}: </span>
              {i.problem}
            </h3>
            <p className="mt-2.5 flex gap-3 text-muted">
              <CircleCheck aria-hidden className="mt-1 size-5 shrink-0 text-leaf" />
              <span>
                <span className="sr-only">{p.withUs}: </span>
                {i.help}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
