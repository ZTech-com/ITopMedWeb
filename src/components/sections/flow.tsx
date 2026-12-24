"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Dict } from "@/content";
import { NextStep } from "../next-step";
import { SCENES } from "./scenes";

const STEP = 4600;

/**
 * The patient's way through the clinic. It plays once by itself when it comes into view;
 * choosing a step or pressing pause hands it over to the visitor.
 */
export function Flow({ t }: { t: Dict }) {
  const f = t.flow;
  const last = f.steps.length - 1;
  const [at, setAt] = useState(0);
  const [mode, setMode] = useState<"waiting" | "playing" | "paused">("waiting");
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !stage.current) return;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        seen.disconnect();
        setMode((m) => (m === "waiting" ? "playing" : m));
      },
      { threshold: 0.45 },
    );
    seen.observe(stage.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (mode !== "playing") return;
    const next = setTimeout(() => (at < last ? setAt(at + 1) : setMode("paused")), STEP);
    return () => clearTimeout(next);
  }, [mode, at, last]);

  const playing = mode === "playing";
  const Scene = SCENES[at]!;
  const Icon = playing ? Pause : at === last ? RotateCcw : Play;
  const press = () => {
    if (playing) return setMode("paused");
    if (at === last) setAt(0);
    setMode("playing");
  };

  return (
    <section id="yol" className="section-y bg-ground">
      <div className="wrap">
        <div className="lg:text-center">
          <h2 className="text-section">{f.title}</h2>
          <p className="mt-4 text-lead text-muted">{f.text}</p>
        </div>

        <div ref={stage} className="mt-10 lg:mt-14">
          <ol className="grid grid-cols-5" style={{ "--step": `${STEP}ms` } as CSSProperties}>
            {f.steps.map((s, i) => (
              <li key={s.name} className="relative">
                {i < last && (
                  <span aria-hidden className="absolute top-[1.3125rem] right-[calc(-50%+1.625rem)] left-[calc(50%+1.625rem)] h-1 overflow-hidden rounded-full bg-line lg:top-6">
                    <span key={`${at}-${mode}`} className={`block h-full origin-left bg-blue ${playing && i === at ? "timer" : ""}`} style={{ transform: `scaleX(${i < at ? 1 : 0})` }} />
                  </span>
                )}
                <button
                  type="button"
                  aria-current={i === at ? "step" : undefined}
                  onClick={() => {
                    setAt(i);
                    setMode("paused");
                  }}
                  className="group flex w-full flex-col items-center gap-2.5 rounded-control pb-2"
                >
                  <span className={`grid size-11 place-items-center rounded-full border-2 text-base font-bold transition-all duration-400 lg:size-13 ${i <= at ? "border-blue bg-blue text-white" : "border-line bg-white text-muted group-hover:border-blue group-hover:text-blue"} ${i === at ? "ring-6 ring-sky-2" : ""}`}>{i + 1}</span>
                  <span className={`text-xs max-[319px]:text-[0.5625rem] font-semibold transition-colors sm:text-base ${i === at ? "text-navy" : "text-muted group-hover:text-navy"}`}>{s.name}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="relative mt-7 overflow-hidden rounded-panel bg-white shadow-paper lg:mt-9 lg:grid lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)]">
            <div className="grid items-center p-6 pr-16 sm:p-10 lg:p-14">
              {f.steps.map((s, i) => (
                <div key={s.name} className={`role-text [grid-area:1/1] ${i === at ? "" : "invisible"}`}>
                  <h3 className="text-title lg:text-role">{s.title}</h3>
                  <p className="mt-3 text-muted lg:mt-5 lg:text-lead">{s.text}</p>
                </div>
              ))}
            </div>
            <div aria-hidden className="grid h-[27rem] place-items-center overflow-hidden bg-[radial-gradient(30rem_20rem_at_70%_10%,#fff,transparent),linear-gradient(135deg,#dbe8ff,#dff3ea)] p-4 sm:p-10 lg:h-[33rem]">
              <div key={`${at}-${mode === "waiting"}`} className="flex w-full justify-center">
                <Scene f={f} />
              </div>
            </div>
            <button type="button" onClick={press} aria-label={playing ? f.pause : at === last ? f.again : f.play} className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-white text-navy shadow-paper transition-colors hover:text-blue">
              <Icon aria-hidden className="size-4.5" />
            </button>
          </div>
        </div>
        <NextStep t={t} text={f.cta} className="mt-8 lg:justify-center" />
      </div>
    </section>
  );
}
