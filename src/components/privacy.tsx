import { dictionaries, homePath, privacyPath, type Locale } from "@/content";
import { site } from "@/lib/site";
import { Footer } from "./footer";
import { Header } from "./header";

export function Privacy({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <>
      <Header locale={locale} home={homePath[locale]} paths={privacyPath} loginUrl={site.loginUrl} nav={t.nav} common={t.common} />
      <main id="main" className="wrap py-16 lg:py-24">
        <h1 className="text-section">{t.privacy.title}</h1>
        <div className="mt-10 max-w-2xl space-y-8">
          {t.privacy.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-title">{s.h}</h2>
              <p className="mt-2 text-muted">{s.p}</p>
            </section>
          ))}
        </div>
        <a href={homePath[locale]} className="btn btn-outline mt-12">
          {t.privacy.back}
        </a>
      </main>
      <Footer locale={locale} t={t} />
    </>
  );
}
