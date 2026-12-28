/** Everything that changes between installations. Unset contacts are simply not shown. */
const clean = (v: string | undefined) => (v ?? "").trim();

/** Vercel names the production domain by itself; without this, search engines would be sent to localhost. */
const vercel = clean(process.env.VERCEL_PROJECT_PRODUCTION_URL);
const own = clean(process.env.NEXT_PUBLIC_SITE_URL);

export const site = {
  url: ((own.includes("localhost") && vercel ? "" : own) || (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/+$/, ""),
  loginUrl: "https://itopmed.itoppos.uz/login",
  telegram: clean(process.env.NEXT_PUBLIC_TELEGRAM_URL) || "https://t.me/ITopSolutions",
  phone: clean(process.env.NEXT_PUBLIC_PHONE),
  email: clean(process.env.NEXT_PUBLIC_EMAIL),
};
