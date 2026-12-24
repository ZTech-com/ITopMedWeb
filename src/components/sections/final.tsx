import { privacyPath, type Dict, type Locale } from "@/content";
import { site } from "@/lib/site";
import { DemoForm } from "../demo-form";

export function Final({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <section className="navy-light relative overflow-clip text-white">
      <div className="section-y wrap relative grid gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,1fr)_29rem] lg:items-center">
        <div className="on-navy">
          <h2 className="text-display">{t.final.title}</h2>
          <p className="mt-6 max-w-lg text-lead text-on-navy">{t.final.text}</p>
          {site.telegram && (
            <a href={site.telegram} className="btn btn-ghost mt-8">
              {t.final.telegram}
            </a>
          )}
        </div>
        <div id="demo" className="scroll-mt-24 rounded-panel bg-white p-6 text-navy shadow-screen sm:p-9">
          <DemoForm
            locale={locale}
            t={t.form}
            planNames={Object.fromEntries(t.pricing.plans.map((p) => [p.id, p.name]))}
            privacyHref={privacyPath[locale]}
            contacts={[
              ...(site.telegram ? [{ href: site.telegram, label: t.footer.telegram }] : []),
              ...(site.phone ? [{ href: `tel:${site.phone.replace(/[^+\d]/g, "")}`, label: site.phone }] : []),
              ...(site.email ? [{ href: `mailto:${site.email}`, label: site.email }] : []),
            ]}
          />
        </div>
      </div>
    </section>
  );
}
