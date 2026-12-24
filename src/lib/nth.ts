import type { CSSProperties } from "react";

/** Order inside a moving block: each next item starts a little later. */
export const nth = (i: number) => ({ "--i": i }) as CSSProperties;
