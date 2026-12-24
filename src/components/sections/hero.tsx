import type { CSSProperties } from "react";
import { Check, Send } from "lucide-react";
import type { Dict, Locale } from "@/content";
import { nth } from "@/lib/nth";
import { site } from "@/lib/site";
import { BrowserFrame, PhoneFrame } from "../screen";

export function Hero({ locale, t }: { locale: Locale; t: Dict }) {
  const h = t.hero;
  const live = t.flow.live;
  return (
    <section id="top" className="sky-light -mt-16 overflow-clip lg:-mt-18">
      <div className="wrap grid items-center gap-12 pt-26 pb-20 lg:min-h-[min(52rem,100svh)] lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1fr)] lg:gap-10 lg:pt-28 lg:pb-20">
        <div>
          <p className="hero-after text-sm font-bold text-blue" style={nth(0)}>
            {h.label}
          </p>
          <h1 className="mt-4 text-display">
            {h.title.map((line, i) => (
              <span key={line} className="hero-line -mb-[0.16em] block overflow-clip pb-[0.16em]" style={nth(i)}>
                <span className={`block ${i ? "text-blue" : ""}`}>{line} </span>
              </span>
            ))}
          </h1>
          <p className="hero-after mt-6 max-w-lg text-lead text-muted" style={nth(1)}>
            {h.text}
          </p>
          <div className="hero-after mt-8 flex flex-col gap-3 sm:flex-row" style={nth(2)}>
            <a href="#demo" className="btn btn-primary px-7">
              {t.common.demo}
            </a>
            {site.telegram ? (
              <a href={site.telegram} className="btn btn-outline">
                <Send aria-hidden className="size-4.5" />
                {h.telegram}
              </a>
            ) : (
              <a href="#narxlar" className="btn btn-outline">
                {h.prices}
              </a>
            )}
          </div>
          <p className="hero-after mt-5 text-sm text-muted" style={nth(3)}>
            {h.note}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-72 sm:max-w-none lg:mx-0 lg:w-auto reach">
          <div className="hero-screen max-sm:hidden sm:pb-14 sm:pl-10">
            <BrowserFrame locale={locale} name="owner-home" alt={h.alt} sizes="(width >= 64rem) 52rem, 92vw" eager crop="aspect-[2214/1236]" />
          </div>
          <div className="drift bottom-0 left-0 z-10 sm:absolute sm:w-40 lg:max-xl:w-32 xl:w-46" style={{ "--drift": "-2.5rem" } as CSSProperties}>
            <PhoneFrame locale={locale} name="owner-phone" alt={h.altPhone} sizes="(width >= 40rem) 13rem, 18rem" eager crop="aspect-[754/1290]" className="hero-phone" />
          </div>
          {/* What the program does while you look: a payment comes in, the next patient is called. */}
          <div className="drift absolute -right-4 -bottom-6 z-20 sm:right-[31%] sm:bottom-0" style={{ "--drift": "-5rem" } as CSSProperties}>
            <div className="hero-chip paper flex items-center gap-3 py-3 pr-5 pl-3" style={nth(0)}>
              <span className="grid size-10 place-items-center rounded-full bg-mint text-done">
                <Check aria-hidden className="size-5 stroke-[2.5]" />
              </span>
              <span>
                <span className="block text-xs text-muted">{h.chips.paid}</span>
                <strong className="block text-base whitespace-nowrap">{live.total}</strong>
              </span>
            </div>
          </div>
          <div className="drift absolute -top-8 -left-4 z-20 sm:-top-6 sm:right-8 sm:left-auto" style={{ "--drift": "-4rem" } as CSSProperties}>
            <div className="hero-chip paper flex items-center gap-3 py-3 pr-5 pl-3" style={nth(1)}>
              <span className="grid size-10 place-items-center rounded-full bg-blue text-base font-extrabold text-white">{live.number}</span>
              <span>
                <span className="block text-xs text-muted">{h.chips.next}</span>
                <strong className="block text-sm whitespace-nowrap">{live.patient}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
