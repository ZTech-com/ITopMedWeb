import type { Dict } from "@/content";
import { nth } from "@/lib/nth";

export function Start({ t }: { t: Dict }) {
  return (
    <section className="section-y wrap">
      <h2 className="max-w-3xl text-section">{t.start.title}</h2>
      <ol data-show="" className="mt-10 grid lg:mt-14 lg:grid-cols-3">
        {t.start.steps.map((s, i) => (
          <li key={s.name} className="relative pb-9 pl-17 last:pb-0 lg:pr-12 lg:pb-0 lg:pl-0">
            {i < 2 && (
              <span aria-hidden className="absolute bg-line max-lg:top-14 max-lg:bottom-1 max-lg:left-6 max-lg:w-0.5 lg:top-6 lg:right-3 lg:left-16 lg:h-0.5">
                <span className="fill block h-full bg-blue max-lg:hidden" style={nth(1 + i * 4)} />
              </span>
            )}
            <span aria-hidden className="rise absolute top-0 left-0 grid size-13 place-items-center rounded-2xl bg-blue text-title text-white lg:static" style={nth(i * 4)}>
              {i + 1}
            </span>
            <h3 className="pt-3 text-title lg:pt-6">{s.name}</h3>
            <p className="mt-2 text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
