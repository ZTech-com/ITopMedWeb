import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { dictionaries, homePath, privacyPath, type Locale } from "@/content";
import { site } from "@/lib/site";
import "@/app/globals.css";

const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 rounded-control bg-navy px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          {dictionaries[locale].common.skip}
        </a>
        {children}
      </body>
    </html>
  );
}

export function pageMetadata(locale: Locale, page: "home" | "privacy"): Metadata {
  const d = dictionaries[locale];
  const paths = page === "home" ? homePath : privacyPath;
  const title = page === "home" ? d.meta.title : `${d.privacy.title} — ITop Med`;
  const description = page === "home" ? d.meta.description : d.privacy.description;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    ...(page === "home" ? { keywords: d.meta.keywords } : {}),
    alternates: { canonical: paths[locale], languages: { uz: paths.uz, ru: paths.ru, "x-default": paths.uz } },
    openGraph: {
      type: "website",
      siteName: "ITop Med",
      title,
      description,
      url: paths[locale],
      locale: locale === "uz" ? "uz_UZ" : "ru_RU",
      alternateLocale: locale === "uz" ? "ru_RU" : "uz_UZ",
      images: [{ url: `/og-${locale}.png`, width: 1200, height: 630, alt: d.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`/og-${locale}.png`] },
  };
}
