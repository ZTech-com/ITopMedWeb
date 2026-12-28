/**
 * Browser check of the running site: npm run build && npm start, then npm run check [-- http://localhost:3000]
 * Covers both languages: layout widths, length, type sizes, links, the patient's path, roles, menu, form, FAQ, console errors, accessibility (axe).
 * Opening Telegram is recorded instead of done, so nothing is sent to anyone.
 */
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import * as engines from "playwright-core";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
let failed = 0;
const ok = (name, pass, detail = "") => {
  if (!pass) failed++;
  console.log(`${pass ? "ok  " : "FAIL"} ${name}${pass || !detail ? "" : ` — ${detail}`}`);
};

// CHECK_ENGINE=firefox or webkit needs that browser installed by Playwright.
const engine = process.env.CHECK_ENGINE ?? "chromium";
const browser = await engines[engine].launch(engine === "chromium" ? { channel: process.env.CHECK_BROWSER ?? "chrome" } : { executablePath: process.env.CHECK_PATH });
const open = async (path, width, opts = {}) => {
  const ctx = await browser.newContext({ viewport: { width, height: width < 700 ? 844 : 900 }, reducedMotion: "reduce", ...(engine === "firefox" ? {} : { isMobile: width < 700 }), hasTouch: width < 700, bypassCSP: true, ...opts });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  page.problems = [];
  page.on("pageerror", (e) => page.problems.push(String(e)));
  page.on("console", (m) => m.type() === "error" && page.problems.push(m.text()));
  await page.goto(BASE + path, { waitUntil: "load" });
  return page;
};

const layout = async (path, width) => {
  const page = await open(path, width);
  const r = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const small = [...document.querySelectorAll("button, .btn, input:not([name=website]), select, summary")]
      .filter((e) => e.checkVisibility())
      // A checkbox is pressed by its whole label.
      .filter((e) => (e.closest("label") ?? e).getBoundingClientRect().height < 43.5)
      .map((e) => e.textContent.trim() || e.name);
    const cut = [...document.querySelectorAll("h1,h2,h3,p,li,a,button,dd,dt,td,th")].filter((e) => e.checkVisibility() && !e.closest(".sr-only") && !e.querySelector(":scope > [aria-hidden].absolute") && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline" && !e.querySelector("img,svg")).map((e) => e.textContent.trim().slice(0, 50));
    const sizes = new Set([...document.querySelectorAll("body *")].filter((e) => !e.closest("[data-logo]") && e.checkVisibility() && [...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())).map((e) => getComputedStyle(e).fontSize));
    return { sizes: [...sizes], screens: document.documentElement.scrollHeight / innerHeight, shots: [...document.images].filter((i) => i.checkVisibility({ visibilityProperty: true }) && i.src.includes("screens")).length, over: document.documentElement.scrollWidth - vw, small, cut };
  });
  ok(`${path} ${width}px: no sideways scroll`, r.over <= 0, `${r.over}px`);
  ok(`${path} ${width}px: text fits`, !r.cut.length, r.cut.join(" | "));
  if (width < 700) ok(`${path} ${width}px: controls ≥ 44px`, !r.small.length, r.small.join(" | "));
  ok(`${path} ${width}px: at most 8 type sizes`, r.sizes.length <= 8, r.sizes.join());
  // First view (computer and phone; only the phone on a narrow window) and the chosen role.
  ok(`${path} ${width}px: at most three pictures of the program at a time`, r.shots === (path === "/" || path === "/ru" ? (width < 640 ? 2 : 3) : 0), String(r.shots));
  if (width === 1440 || width === 390) ok(`${path} ${width}px: page length`, r.screens <= (width === 390 ? 27 : 16), r.screens.toFixed(1));
  ok(`${path} ${width}px: clean console`, !page.problems.length, page.problems.join(" | "));
  await page.context().close();
};

const a11y = async (path, width) => {
  const page = await open(path, width);
  await page.addScriptTag({ content: axe });
  const run = () => page.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"], resultTypes: ["violations"] })).violations.map((v) => `${v.id}: ${v.nodes[0].target} (${v.nodes.length})`));
  const v = await run();
  ok(`${path} ${width}px: accessibility`, !v.length, v.join(" | "));
  await page.context().close();
};

const links = async (path) => {
  const page = await open(path, 1440);
  const r = await page.evaluate(() => ({
    dead: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href")).filter((h) => !document.getElementById(h.slice(1))),
    inner: [...new Set([...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin)).map((h) => h.split("#")[0]))],
    lang: document.documentElement.lang,
    alternates: [...document.querySelectorAll("link[hreflang]")].map((l) => l.hreflang).sort().join(),
    canonical: !!document.querySelector("link[rel=canonical]"),
    description: document.querySelector("meta[name=description]")?.content.length ?? 0,
    og: document.querySelector('meta[property="og:image"]')?.content ?? "",
    login: !!document.querySelector('a[href="https://itopmed.itoppos.uz/login"]'),
    leftovers: document.body.innerText.match(/undefined|\[object|\{n\}|TODO/g),
  }));
  ok(`${path}: anchors lead somewhere`, !r.dead.length, r.dead.join());
  for (const url of [...r.inner, BASE + new URL(r.og).pathname]) ok(`${path}: opens ${new URL(url).pathname}`, (await page.request.get(url)).ok());
  ok(`${path}: lang, canonical, hreflang, description, login`, r.lang === (path.startsWith("/ru") ? "ru" : "uz") && r.canonical && r.alternates === "ru,uz,x-default" && r.description > 50 && r.login, JSON.stringify(r));
  ok(`${path}: no leftover placeholders`, !r.leftovers, String(r.leftovers));
  await page.context().close();
};

const behaviour = async (path) => {
  const page = await open(path, 1440);
  const tabs = page.getByRole("tab");
  const seen = [];
  for (let i = 0; i < (await tabs.count()); i++) {
    await tabs.nth(i).click();
    const shown = page.locator("#role-panel .role-shot:not(.invisible) img:visible");
    seen.push((await shown.count()) === 1 ? await shown.getAttribute("alt") : "");
  }
  ok(`${path}: each of four people has their own screen`, seen.length === 4 && new Set(seen).size === 4 && !seen.includes(""), seen.join(" | "));
  await tabs.nth(3).press("ArrowRight");
  ok(`${path}: tabs by keyboard`, (await tabs.nth(0).getAttribute("aria-selected")) === "true");
  const broken = await page.evaluate(async () => {
    for (const i of document.images) i.loading = "eager";
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    return [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src);
  });
  ok(`${path}: every picture loads`, !broken.length, broken.join());
  // With motion on: every waiting block is shown after scrolling, and the patient's path plays by itself and can be paused.
  const moving = await open(path, 1440, { reducedMotion: "no-preference" });
  await moving.locator('[data-show="wait"]').first().waitFor({ state: "attached" });
  await moving.locator("#yol ol").first().evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 120, behavior: "instant" }));
  const step = moving.locator('#yol [aria-current="step"]');
  await moving.waitForFunction(() => document.querySelector('#yol [aria-current="step"]')?.textContent.startsWith("2"));
  await moving.locator("#yol button[aria-label]").click();
  const stopped = await step.textContent();
  await moving.waitForTimeout(5000);
  ok(`${path}: the path plays by itself and stops on pause`, (await step.textContent()) === stopped);
  await moving.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  await moving.waitForTimeout(2500);
  const hidden = await moving.evaluate(() => [...document.querySelectorAll(".rise")].filter((e) => getComputedStyle(e).opacity !== "1").length + document.querySelectorAll('[data-show="wait"]').length);
  ok(`${path}: everything is shown after scrolling`, hidden === 0, String(hidden));
  ok(`${path}: clean console with motion`, !moving.problems.length, moving.problems.join(" | "));
  await moving.context().close();

  for (let i = 0; i < 5; i++) {
    await page.locator("#yol ol button").nth(i).click();
    ok(`${path}: step ${i + 1} opens`, (await page.locator("#yol .role-text:not(.invisible)").count()) === 1 && (await page.locator('#yol [aria-current="step"]').textContent()).startsWith(String(i + 1)));
  }
  const days = await page.locator("#narxlar").innerText();
  ok(`${path}: prices of all plans and the price per day`, ["9 700", "190 000", "290 000", "390 000"].every((x) => days.replace(/\u00a0/g, " ").includes(x)));
  const pick = page.locator("#tanlov");
  const picked = async () => (await pick.locator("output").innerText()).replace(/\u00a0/g, " ");
  ok(`${path}: nothing marked is the plan and the setup`, /290 000[\s\S]*300 \$$/.test((await picked()).trim()), await picked());
  await pick.getByRole("checkbox").nth(0).check();
  ok(`${path}: one extra is added`, (await picked()).includes("300 $ + 3 000 000"), await picked());
  await pick.locator("[data-plan]").click();
  ok(`${path}: the choice reaches the form`, /Universal \+ Telegram/.test(await page.locator("#demo").innerText()));
  await pick.getByRole("checkbox").nth(1).check();
  ok(`${path}: two extras are added`, (await picked()).includes("300 $ + 6 000 000"), await picked());
  const stock = page.getByRole("switch").last();
  await stock.click();
  ok(`${path}: a module can be switched on`, (await stock.getAttribute("aria-checked")) === "true");

  const faq = page.locator("#savollar details");
  await faq.nth(1).locator("summary").click();
  await faq.nth(2).locator("summary").click();
  ok(`${path}: one answer open at a time`, (await page.locator("#savollar details[open]").count()) === 1);

  await page.evaluate(() => (window.open = (url) => ((window.opened = url), null)));
  const opened = () => page.evaluate(() => window.opened ?? null);
  const form = page.locator("#demo form");
  await form.locator("button[type=submit]").click();
  ok(`${path}: empty form shows four errors`, (await form.locator('[aria-invalid="true"]').count()) === 4 && (await opened()) === null);
  ok(`${path}: focus on the first error`, await form.locator('[name="name"]').evaluate((e) => e === document.activeElement));
  await page.locator('#narxlar li [data-plan="universal"]').click();
  await form.locator('[name="name"]').fill("Sinov");
  await form.locator('[name="clinic"]').fill("Sinov klinika");
  await form.locator('[name="type"]').selectOption("dental");
  const phone = form.locator('[name="phone"]');
  await phone.pressSequentially("90123");
  await form.locator("button[type=submit]").click();
  ok(`${path}: short phone refused`, (await phone.getAttribute("aria-invalid")) === "true" && (await opened()) === null);
  await phone.fill("");
  await phone.pressSequentially("901234567");
  ok(`${path}: phone mask, typed`, (await phone.inputValue()) === "+998 90 123 45 67", await phone.inputValue());
  await phone.fill("998901234567");
  ok(`${path}: phone mask, pasted`, (await phone.inputValue()) === "+998 90 123 45 67", await phone.inputValue());
  await phone.press("End");
  for (let i = 0; i < 17; i++) await phone.press("Backspace");
  ok(`${path}: phone can be erased`, (await phone.inputValue()) === "", await phone.inputValue());
  await phone.pressSequentially("+998901234567");
  ok(`${path}: phone mask, typed with +998`, (await phone.inputValue()) === "+998 90 123 45 67", await phone.inputValue());
  await form.locator("button[type=submit]").click();
  await page.locator('#demo [role="status"]').waitFor();
  const chat = new URL(await opened());
  const text = chat.searchParams.get("text");
  ok(`${path}: Telegram opens at the right chat`, chat.origin + chat.pathname === "https://t.me/ITopSolutions", chat.href);
  ok(`${path}: the message holds everything`, ["Sinov", "+998 90 123 45 67", "Sinov klinika", "Universal"].every((x) => text.includes(x)) && text.split("\n").length === 7, text);
  ok(`${path}: the button opens the same message`, (await page.locator('#demo a[target="_blank"]').getAttribute("href")) === chat.href.replaceAll("+", "%20") || new URL(await page.locator('#demo a[target="_blank"]').getAttribute("href")).searchParams.get("text") === text);
  await page.locator('#demo [role="status"] button').last().click();
  ok(`${path}: going back keeps what was typed`, (await form.locator('[name="name"]').inputValue()) === "Sinov" && (await form.locator('[name="type"]').inputValue()) === "dental");
  const box = await open(path, 360).then(async (p) => { await p.locator('#narxlar li [data-plan="universal"]').click(); const r = await p.locator("#demo").evaluate((e) => e.getBoundingClientRect().right <= innerWidth - 8 && e.scrollWidth <= e.clientWidth); await p.context().close(); return r; });
  ok(`${path}: the form fits a small phone`, box, "");
  await page.context().close();

  const m = await open(path, 390);
  ok(`${path}: only the open plan has a button`, (await m.locator("#narxlar li [data-plan]").count()) === 1 && (await m.locator('#narxlar li [data-plan="universal"]').isVisible()));
  await m.evaluate(() => scrollTo(0, 0));
  const burger = m.locator('button[aria-controls="mobile-menu"]');
  await burger.click();
  ok(`${path}: menu opens`, await m.locator("#mobile-menu").isVisible());
  await m.keyboard.press("Escape");
  ok(`${path}: Escape closes the menu`, !(await m.locator("#mobile-menu").isVisible()));
  await burger.click();
  await m.locator('#mobile-menu a[href="#narxlar"]').click();
  await m.waitForTimeout(400);
  const top = await m.locator("#narxlar").evaluate((e) => e.getBoundingClientRect().top);
  ok(`${path}: menu link scrolls to prices`, !(await m.locator("#mobile-menu").isVisible()) && Math.abs(top) < 120, String(top));
  await m.context().close();
};

const jobs = [];
for (const p of ["/", "/ru"]) {
  for (const w of [320, 390, 768, 1024, 1440, 1920]) jobs.push(() => layout(p, w));
  jobs.push(() => a11y(p, 390), () => a11y(p, 1440), () => links(p), () => behaviour(p));
}
for (const p of ["/maxfiylik", "/ru/privacy"]) jobs.push(() => layout(p, 390), () => a11y(p, 1440), () => links(p));
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (jobs.length) await jobs.shift()().catch((e) => ok("check crashed", false, String(e).slice(0, 400)));
  }),
);
await browser.close();
console.log(failed ? `\n${failed} problem(s)` : "\nAll good");
process.exit(failed ? 1 : 0);
