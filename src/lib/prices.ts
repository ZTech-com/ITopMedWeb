/** Prices outside the plans. The plans' own prices live next to their texts in src/content. */
export const SETUP_USD = 300;
export const EXTRA_UZS = 3_000_000;

export const money = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
