import Image from "next/image";
import type { Locale } from "@/content";
import { screens, screenSrc, type ScreenName } from "@/lib/screens";

interface Props {
  locale: Locale;
  name: ScreenName;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
  /** Shape of the visible part; the picture is cut at the bottom. */
  crop?: string;
}

function Shot({ locale, name, alt, sizes, eager, crop = "" }: Props) {
  return <Image src={screenSrc(locale, name)} alt={alt} width={screens[name][0]} height={screens[name][1]} sizes={sizes} quality={85} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} className={`block w-full object-cover object-top ${crop}`} />;
}

export function BrowserFrame({ className = "", ...shot }: Props) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-ground shadow-screen ${className}`}>
      <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-line bg-ground px-4">
        <i className="size-2.5 rounded-full bg-[#c4d0e0]" />
        <i className="size-2.5 rounded-full bg-[#c4d0e0]" />
        <i className="size-2.5 rounded-full bg-[#c4d0e0]" />
      </div>
      <Shot {...shot} />
    </div>
  );
}

export function PhoneFrame({ className = "", ...shot }: Props) {
  return (
    <div className={`overflow-hidden rounded-[2rem] border-[6px] border-navy bg-ground shadow-screen ${className}`}>
      <Shot {...shot} />
    </div>
  );
}
