// Opens IG story highlights and harvests frame images/videos.
import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "assets-raw", "highlights");
mkdirSync(outDir, { recursive: true });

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
await page.goto("https://www.instagram.com/minkaespacios/", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(4000);

// List highlight entries (alt text + position)
const entries = await page.evaluate(() =>
  [...document.querySelectorAll("a")]
    .filter((a) => (a.querySelector("img")?.alt || "").includes("highlight"))
    .map((a) => ({ href: a.href, alt: a.querySelector("img").alt }))
);
console.log("Highlights found:", entries.length);
entries.forEach((e, i) => console.log(i, e.href, "|", e.alt));

const saved = [];
async function harvestMedia(tag) {
  const media = await page.evaluate(() => {
    const imgs = [...document.images].map((i) => i.src).filter((s) => s.includes("t51.") || s.includes("fbcdn"));
    const vids = [...document.querySelectorAll("video")].map((v) => v.src || v.currentSrc).filter(Boolean);
    return { imgs, vids };
  });
  for (const src of media.imgs) {
    const m = src.match(/\/(\d+_\d+_\d+_n\.(?:jpg|webp))/);
    if (!m) continue;
    const file = `${tag}-${m[1].split("_")[0]}.jpg`;
    if (saved.includes(file)) continue;
    const res = await ctx.request.get(src).catch(() => null);
    if (res && res.ok()) {
      const buf = await res.body();
      if (buf.length > 8000) {
        writeFileSync(join(outDir, file), buf);
        saved.push(file);
        console.log("saved", file, buf.length);
      }
    }
  }
  return media.vids;
}

for (let h = 0; h < Math.min(entries.length, 5); h++) {
  const tag = `h${h}`;
  const link = page.locator('a[href="' + entries[h].href.split("?")[0] + '"]').first();
  // href may include query; fall back to nth highlight anchor
  const clicked = await page
    .locator('a:has(img[alt*="highlight"])')
    .nth(h)
    .click()
    .then(() => true)
    .catch(() => false);
  if (!clicked) { console.log(tag, "click failed"); continue; }
  await page.waitForTimeout(2500);
  const vids = new Set();
  for (let f = 0; f < 24; f++) {
    (await harvestMedia(tag)).forEach((v) => vids.add(v));
    // tap right side to advance story
    await page.mouse.click(1100, 500).catch(() => {});
    await page.waitForTimeout(1600);
    const stillOpen = await page.locator('img[alt*="highlight"], video').first().isVisible().catch(() => false);
    const hasClose = await page.locator('svg[aria-label="Close"]').first().isVisible().catch(() => false);
    if (!stillOpen && !hasClose) break;
    if (f > 3 && saved.length % 7 === 0) { /* continue */ }
  }
  console.log(tag, "videos seen:", vids.size);
  await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(1200);
}
writeFileSync(join(root, "assets-raw", "highlights-manifest.json"), JSON.stringify(saved, null, 2));
await browser.close();
console.log("Done:", saved.length, "highlight frames");
