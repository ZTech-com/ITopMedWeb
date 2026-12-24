import type { MetadataRoute } from "next";
import { homePath, privacyPath, LOCALES } from "@/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [homePath, privacyPath].flatMap((paths, i) =>
    LOCALES.map((l) => ({
      url: site.url + paths[l],
      changeFrequency: "monthly" as const,
      priority: i === 0 ? 1 : 0.2,
      alternates: { languages: { uz: site.url + paths.uz, ru: site.url + paths.ru } },
    })),
  );
}
