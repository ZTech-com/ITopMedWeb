"use client";

import { useState } from "react";
import type { Dict } from "@/content";

/** Turn parts of the program off and see what is left in the menu. */
export function Modules({ m }: { m: Dict["distinct"]["modules"] }) {
  const all = [...m.on, ...m.off];
  const [off, setOff] = useState<string[]>(m.off);
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <ul className="divide-y divide-line">
        {all.map((x) => {
          const on = !off.includes(x);
          return (
            <li key={x}>
              <button type="button" role="switch" aria-checked={on} onClick={() => setOff(on ? [...off, x] : off.filter((y) => y !== x))} className="flex min-h-12 w-full items-center justify-between gap-4 text-left font-semibold">
                {x}
                <span aria-hidden className={`h-7 w-12 shrink-0 rounded-full p-1 transition-colors duration-300 ${on ? "bg-leaf" : "bg-edge"}`}>
                  <span className={`block size-5 rounded-full bg-white transition-transform duration-300 ease-out ${on ? "translate-x-5" : ""}`} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div aria-hidden className="rounded-control bg-ground p-4">
        <p className="text-xs text-muted">{m.menu}</p>
        <ul className="-mx-1 mt-2 text-sm font-semibold">
          {all.map((x) => (
            <li key={x} className={`grid transition-all duration-400 ease-out ${off.includes(x) ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]"}`}>
              <span className="overflow-hidden px-1">
                <span className="my-1 block rounded-lg bg-white px-3.5 py-2 shadow-paper">{x}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The same word in each language of the program. */
export function Languages({ l }: { l: Dict["distinct"]["languages"] }) {
  const [at, setAt] = useState(0);
  const [lang, word] = l.words[at]!;
  return (
    <div>
      <p key={lang} lang={lang} className="word-in text-section text-blue sm:text-role">
        {word}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {l.words.map(([code], i) => (
          <button key={code} type="button" lang={code} aria-pressed={i === at} onClick={() => setAt(i)} className={`min-h-11 rounded-control px-3 text-sm font-bold transition-colors duration-200 ${i === at ? "bg-blue text-white" : "bg-ground hover:bg-sky-2"}`}>
            {l.names[code as keyof typeof l.names]}
          </button>
        ))}
      </div>
    </div>
  );
}
