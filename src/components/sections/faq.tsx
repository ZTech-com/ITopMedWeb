import type { Dict } from "@/content";

export function Faq({ t }: { t: Dict }) {
  return (
    <section id="savollar" className="section-y wrap grid gap-8 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)] lg:gap-20">
      <h2 className="text-section">{t.faq.title}</h2>
      <div className="border-t border-line">
        {t.faq.items.map((i) => (
          <details key={i.q} name="faq" className="disclosure border-b border-line">
            <summary className="flex min-h-17 items-center justify-between gap-6 py-4 transition-colors duration-200 hover:text-blue">
              <h3 className="text-lead font-bold">{i.q}</h3>
              <span aria-hidden className="sign" />
            </summary>
            <p className="max-w-2xl pb-6 text-muted">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
