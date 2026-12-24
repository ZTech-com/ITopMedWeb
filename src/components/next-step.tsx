import { ArrowRight } from "lucide-react";
import type { Dict } from "@/content";

/** The quiet next step at the end of a section: always the demo. */
export function NextStep({ text, t, className = "" }: { text: string; t: Dict; className?: string }) {
  return (
    <p className={`flex flex-col gap-x-4 sm:flex-row sm:items-center ${className}`}>
      <span>{text}</span>
      <a href="#demo" className="link shrink-0">
        {t.common.demo}
        <ArrowRight aria-hidden className="size-4.5" />
      </a>
    </p>
  );
}
