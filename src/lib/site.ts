/** Everything that changes between installations. Unset contacts are simply not shown. */
const clean = (v: string | undefined) => (v ?? "").trim();

export const site = {
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/+$/, ""),
  loginUrl: "https://itopmed.itoppos.uz/login",
  telegram: clean(process.env.NEXT_PUBLIC_TELEGRAM_URL) || "https://t.me/ITopSolutions",
  phone: clean(process.env.NEXT_PUBLIC_PHONE),
  email: clean(process.env.NEXT_PUBLIC_EMAIL),
};
