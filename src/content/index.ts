import { ru } from "./ru";
import { uz } from "./uz";

export type { Dict } from "./uz";
export const LOCALES = ["uz", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const dictionaries = { uz, ru };

export const homePath: Record<Locale, string> = { uz: "/", ru: "/ru" };
export const privacyPath: Record<Locale, string> = { uz: "/maxfiylik", ru: "/ru/privacy" };
