// Clicks through IG carousels (Next) to preload deeper slides; keeps largest per image id.
import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets-raw", "carousels");
mkdirSync(outDir, { recursive: true });

const posts = [
  "Df1tiycxc6I", "Dfry6zVRdhj", "DfmNKA3EWA0", "DfjpZVhRgP1", "DfhEJIBjg7T", "DfZe0NhOVpc",
  "DfUPfPmDnyq", "DfRpNtGRRGN", "DfPckiKjp1J", "DfHVuagOUiu", "DfEx4vXOPdj", "DfCNJ-yDoas",
];
const isReel = (c) => ["Dfry6zVRdhj", "DfZe0NhOVpc", "DfHVuagOUiu"].includes(c);

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox"],
});
const ctx = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36",
  viewport: { width: 1400, height: 1000 },
});
const page = await ctx.newPage();
const byBase = new Map();

async function harvest() {
  const srcs = await page.evaluate(() =>
    [...document.images].map((i) => i.src).filter((s) => s.includes("t51.82787-15"))
  );
  for (const src of srcs) {
    const m = src.match(/\/(\d+_\d+_\d+_n\.jpg)/);
    if (!m) continue;
    const base = m[1];
    const dest = join(outDir, `${base.split("_")[0]}.jpg`);
    const res = await ctx.request.get(src).catch(() => null);
    if (!res || !res.ok()) continue;
    const buf = await res.body();
    const prev = byBase.get(base);
    if (!prev || buf.length > prev.bytes) {
      writeFileSync(dest, buf);
      byBase.set(base, { bytes: buf.length });
    }
  }
}

for (const code of posts) {
  const url = `https://www.instagram.com/minkaespacios/${isReel(code) ? "reel" : "p"}/${code}/`;
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(3200);
  const before = byBase.size;
  await harvest();
  for (let i = 0; i < 7; i++) {
    const next = page.locator('button[aria-label="Next"]').first();
    if (!(await next.isVisible().catch(() => false))) break;
    const ok = await next.click().then(() => true).catch(() => false);
    if (!ok) break;
    await page.waitForTimeout(1100);
    await harvest();
  }
  console.log(code, "+new:", byBase.size - before, "| total:", byBase.size);
}
writeFileSync(
  join(root, "assets-raw", "carousels-manifest.json"),
  JSON.stringify([...byBase.entries()].map(([base, v]) => ({ base, bytes: v.bytes })), null, 2)
);
await browser.close();
console.log("Done:", byBase.size);
