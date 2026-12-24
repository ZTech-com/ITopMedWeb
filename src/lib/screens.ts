import type { Locale } from "@/content";
import sizes from "./screens.json";

/**
 * Real pictures of the program with invented data: public/screens/<uz|ru>/<name>.webp.
 * "owner-home" is in the first view, the four role names are in the role tour, "-phone" versions are for phones.
 * Replace one with `npm run screen -- <uz|ru> <name> <file.png>`: it converts the picture and records its size.
 */
export type ScreenName = keyof typeof sizes;
export const screens = sizes as unknown as Record<ScreenName, readonly [width: number, height: number]>;
export const screenSrc = (locale: Locale, name: ScreenName) => `/screens/${locale}/${name}.webp`;
