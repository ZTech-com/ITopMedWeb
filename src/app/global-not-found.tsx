import type { Metadata } from "next";
import { Shell } from "@/components/shell";
import { Logo } from "@/components/logo";
import { dictionaries, homePath, LOCALES } from "@/content";

export const metadata: Metadata = { title: "404 — ITop Med", robots: { index: false } };

/** An unknown address has no language, so both are shown. */
export default function NotFound() {
  return (
    <Shell locale="uz">
      <main id="main" className="wrap flex min-h-dvh flex-col justify-center gap-10 py-16">
        <Logo />
        {LOCALES.map((l) => {
          const t = dictionaries[l].notFound;
          return (
            <section key={l} lang={l}>
              <h1 className="text-section">{t.title}</h1>
              <p className="mt-2 text-muted">{t.text}</p>
              <a href={homePath[l]} className="btn btn-outline mt-5">
                {t.back}
              </a>
            </section>
          );
        })}
      </main>
    </Shell>
  );
}
