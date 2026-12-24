"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Dict, Locale } from "@/content";
import { Logo } from "./logo";

interface Props {
  locale: Locale;
  home: string;
  /** This page in each language. */
  paths: Record<Locale, string>;
  loginUrl: string;
  nav: Dict["nav"];
  common: Dict["common"];
}

function Languages({ locale, paths, label }: Pick<Props, "locale" | "paths"> & { label: string }) {
  return (
    <div role="group" aria-label={label} className="flex items-center text-sm font-semibold">
      {(["uz", "ru"] as const).map((l) => (
        <a
          key={l}
          href={paths[l]}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          aria-label={l === "uz" ? "UZ — O‘zbekcha" : "RU — Русский"}
          className={`grid min-h-11 min-w-10 place-items-center rounded-control transition-colors ${l === locale ? "text-navy" : "text-muted hover:text-navy"}`}
        >
          <span className={`border-b-2 pb-0.5 ${l === locale ? "border-blue" : "border-transparent"}`}>{l.toUpperCase()}</span>
        </a>
      ))}
    </div>
  );
}

export function Header({ locale, home, paths, loginUrl, nav, common }: Props) {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const [moved, setMoved] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const onHome = paths[locale] === home;
  const to = (hash: string) => (onHome ? hash : home + hash);

  useEffect(() => {
    // The line that decides which section is being read lies at 40% of the window.
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) setHere((h) => (e.isIntersecting ? `#${e.target.id}` : h === `#${e.target.id}` ? "" : h));
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const i of nav.items) {
      const el = document.getElementById(i.href.slice(1));
      if (el) seen.observe(el);
    }
    const scrolled = () => setMoved(scrollY > 8);
    scrolled();
    addEventListener("scroll", scrolled, { passive: true });
    return () => {
      seen.disconnect();
      removeEventListener("scroll", scrolled);
    };
  }, [nav.items]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(width >= 64rem)");
    const close = () => setOpen(false);
    document.addEventListener("keydown", key);
    wide.addEventListener("change", close);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      wide.removeEventListener("change", close);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-240 ${moved || open || !onHome ? "border-line bg-white/90 backdrop-blur-md" : "border-transparent bg-transparent"}`}>
      <div className="wrap flex h-16 items-center gap-1 sm:gap-2 lg:h-18">
        <a href={onHome ? "#top" : home} aria-label={common.home} className="mr-auto shrink-0 rounded-control py-1.5 whitespace-nowrap">
          <Logo />
        </a>
        <nav aria-label={nav.label} className="hidden lg:block">
          <ul className="flex items-center">
            {nav.items.map((i) => (
              <li key={i.href}>
                <a href={to(i.href)} aria-current={here === i.href ? "location" : undefined} className="group inline-flex min-h-11 items-center px-2 text-xs font-medium whitespace-nowrap text-navy/80 xl:px-3.5 xl:text-sm transition-colors hover:text-navy aria-[current]:text-navy">
                  <span className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-blue after:transition-transform after:duration-240 after:ease-ui group-hover:after:scale-x-100 group-aria-[current]:after:scale-x-100">{i.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-1 pl-3 lg:flex">
          <Languages locale={locale} paths={paths} label={nav.language} />
          <a href={loginUrl} className="inline-flex min-h-11 items-center px-3 text-sm font-medium text-muted transition-colors hover:text-navy">
            {common.login}
          </a>
        </div>
        <a href={to("#demo")} className="btn btn-primary max-[319px]:hidden min-h-11 px-4 max-sm:text-sm max-[374px]:px-2.5 max-[374px]:text-xs">
          {common.demo}
        </a>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? nav.close : nav.open}
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-11 shrink-0 place-items-center rounded-control lg:hidden"
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-white lg:hidden">
        <div className="wrap flex min-h-full flex-col pt-2 pb-8">
          <nav aria-label={nav.label}>
            <ul>
              {nav.items.map((i) => (
                <li key={i.href} className="border-b border-line">
                  <a href={to(i.href)} onClick={() => setOpen(false)} className="flex min-h-16 items-center text-title">
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 flex items-center justify-between">
            <a href={loginUrl} className="inline-flex min-h-11 items-center font-semibold text-blue">
              {common.login}
            </a>
            <Languages locale={locale} paths={paths} label={nav.language} />
          </div>
          <a href={to("#demo")} onClick={() => setOpen(false)} className="btn btn-primary mt-auto w-full">
            {common.demo}
          </a>
        </div>
      </div>
    </header>
  );
}
