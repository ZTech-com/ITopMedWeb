/** npm run screen -- <uz|ru> <name> <picture>: puts a product screenshot on the site as WebP and records its size. */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const [locale, name, file] = process.argv.slice(2);
if (!["uz", "ru"].includes(locale) || !/^[a-z0-9-]+$/.test(name ?? "") || !file) {
  console.error("Usage: npm run screen -- <uz|ru> <name> <picture.png>");
  process.exit(1);
}
const dir = new URL(`../public/screens/${locale}/`, import.meta.url);
mkdirSync(dir, { recursive: true });
const out = await sharp(file).resize({ width: 2560, withoutEnlargement: true }).webp({ quality: 88 }).toBuffer({ resolveWithObject: true });
writeFileSync(new URL(`${name}.webp`, dir), out.data);

const list = new URL("../src/lib/screens.json", import.meta.url);
const sizes = { ...JSON.parse(readFileSync(list, "utf8")), [name]: [out.info.width, out.info.height] };
writeFileSync(list, `{\n${Object.entries(sizes).map(([k, v]) => `  "${k}": ${v ? `[${v.join(", ")}]` : "null"}`).join(",\n")}\n}\n`);
console.log(`${locale}/${name}.webp ${out.info.width}x${out.info.height}, ${Math.round(out.info.size / 1024)} KB`);
