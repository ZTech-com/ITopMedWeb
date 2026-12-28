import { dictionaries, homePath, type Locale } from "@/content";
import { OPEN_PLAN } from "@/lib/lead";
import { site } from "@/lib/site";
import { Footer } from "./footer";
import { Header } from "./header";
import { Motion } from "./motion";
import { Audience } from "./sections/audience";
import { Faq } from "./sections/faq";
import { Features } from "./sections/features";
import { Distinct } from "./sections/distinct";
import { Final } from "./sections/final";
import { Flow } from "./sections/flow";
import { Hero } from "./sections/hero";
import { Problems } from "./sections/problems";
import { Pricing } from "./sections/pricing";
import { Roles } from "./sections/roles";
import { Security } from "./sections/security";
import { Start } from "./sections/start";

export function Landing({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "ITop Med",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: t.meta.description,
        url: site.url + homePath[locale],
        inLanguage: ["uz", "ru", "en"],
        offers: t.pricing.plans.filter((p) => p.id === OPEN_PLAN).map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "UZS" })),
      },
      { "@type": "FAQPage", mainEntity: t.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header locale={locale} home={homePath[locale]} paths={homePath} loginUrl={site.loginUrl} nav={t.nav} common={t.common} />
      <main id="main">
        <Hero locale={locale} t={t} />
        <Problems t={t} />
        <Flow t={t} />
        <Roles locale={locale} t={t} />
        <Features t={t} />
        <Distinct t={t} />
        <Audience t={t} />
        <Security t={t} />
        <Start t={t} />
        <Pricing t={t} />
        <Faq t={t} />
        <Final locale={locale} t={t} />
      </main>
      <Motion />
      <Footer locale={locale} t={t} />
    </>
  );
}
