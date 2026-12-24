import { Baby, BedDouble, Building2, FlaskConical, HeartPulse, MapPinned, ScanLine, Stethoscope } from "lucide-react";
import type { Dict } from "@/content";
import { nth } from "@/lib/nth";

function Tooth({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 5.6C10.6 4.4 9 3.5 7.3 3.5 4.8 3.5 3 5.500 3 8.300c0 2 .8 3.300 1.500 4.900.8 1.900.8 6.300 2.700 7.200 2 .9 2-5.400 4.800-5.400s2.800 6.300 4.800 5.400c1.900-.9 1.900-5.300 2.700-7.200.7-1.600 1.500-2.900 1.500-4.900 0-2.800-1.800-4.800-4.300-4.800-1.700 0-3.300.9-4.700 2.100Z" />
    </svg>
  );
}

const ICONS = [Stethoscope, HeartPulse, ScanLine, FlaskConical, Tooth, Baby, Building2, BedDouble, MapPinned];

export function Audience({ t }: { t: Dict }) {
  const a = t.audience;
  return (
    <section id="kimlar-uchun" className="section-y wrap">
      <h2 className="max-w-3xl text-section">{a.title}</h2>
      <ul data-show="" className="mt-10 grid gap-x-10 gap-y-4 sm:gap-y-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-11">
        {a.items.map((c, i) => {
          const Icon = ICONS[i]!;
          return (
            <li key={c.name} className="rise flex gap-4 max-sm:items-center" style={nth(i % 3)}>
              <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-sky text-blue">
                <Icon aria-hidden className="size-6 stroke-[1.75]" />
              </span>
              <div>
                <h3 className="text-lead font-bold">{c.name}</h3>
                <p className="mt-1 text-muted max-sm:hidden">{c.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
