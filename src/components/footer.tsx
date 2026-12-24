import type { Dict, Locale } from "@/content";
import { homePath, privacyPath } from "@/content";
import { site } from "@/lib/site";
import { Logo } from "./logo";

export function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  const home = homePath[locale];
  const link = "inline-flex min-h-11 items-center text-muted transition-colors hover:text-navy";
  const contacts = [
    site.telegram && { href: site.telegram, label: t.footer.telegram },
    site.phone && { href: `tel:${site.phone.replace(/[^+\d]/g, "")}`, label: site.phone },
    site.email && { href: `mailto:${site.email}`, label: site.email },
  ].filter((c) => !!c);
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-muted">{t.footer.text}</p>
        </div>
        <nav aria-label={t.footer.sections}>
          <h2 className="font-bold">{t.footer.sections}</h2>
          <ul className="mt-2">
            {[...t.nav.items, { href: "#savollar", label: t.footer.faq }].map((i) => (
              <li key={i.href}>
                <a href={home + i.href} className={link}>
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-bold">{t.footer.contact}</h2>
          <ul className="mt-2">
            {contacts.map((c) => (
              <li key={c.href}>
                <a href={c.href} className={link}>
                  {c.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`${home}#demo`} className={link}>
                {t.common.demo}
              </a>
            </li>
            <li>
              <a href={site.loginUrl} className={link}>
                {t.common.login}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-col gap-x-10 pb-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} ITop Med. {t.footer.rights} {t.common.screenNote}
        </p>
        <a href={privacyPath[locale]} className={`${link} shrink-0`}>
          {t.footer.privacy}
        </a>
      </div>
    </footer>
  );
}
