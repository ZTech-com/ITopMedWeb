import { privacyPath, type Dict, type Locale } from "@/content";
import { site } from "@/lib/site";
import { DemoForm } from "../demo-form";

export function Final({ locale, t }: { locale: Locale; t: Dict }) {
  return (
    <section className="navy-light relative overflow-clip text-white">
      <div className="section-y wrap relative grid grid-cols-[minmax(0,1fr)] gap-x-20 gap-y-10 lg:grid-cols-[minmax(0,1fr)_29rem] lg:items-center">
        <div className="on-navy">
          <h2 className="text-display">{t.final.title}</h2>
          <p className="mt-6 max-w-lg text-lead text-on-navy">{t.final.text}</p>
          {site.telegram && (
            <a href={site.telegram} className="btn btn-ghost mt-8">
              {t.final.telegram}
            </a>
          )}
        </div>
        <div id="demo" className="scroll-mt-24 rounded-panel bg-white p-5 text-navy min-[375px]:p-6 shadow-screen sm:p-9">
          <DemoForm
            t={t.form}
            planNames={Object.fromEntries(t.pricing.plans.map((p) => [p.id, p.name]))}
            privacyHref={privacyPath[locale]}
            telegram={site.telegram}
          />
        </div>
      </div>
    </section>
  );
}
