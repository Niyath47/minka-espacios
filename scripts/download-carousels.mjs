// Downloads every carousel slide from each Minka Instagram post page.
// Slide images are preloaded in the DOM; we keep the largest download per image id.
import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync, statSync, existsSync } from "node:fs";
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

// base id -> { file, bytes, fromPost }
const byBase = new Map();
const fileFor = (base) => join(outDir, `${base.split("_")[0]}.jpg`);
let seq = 0;

for (const code of posts) {
  const url = `https://www.instagram.com/minkaespacios/${isReel(code) ? "reel" : "p"}/${code}/`;
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(3500);
  const srcs = await page.evaluate(() =>
    [...document.images].map((i) => i.src).filter((s) => s.includes("t51.82787-15"))
  );
  let own = 0;
  for (const src of srcs) {
    const m = src.match(/\/(\d+_\d+_\d+_n\.jpg)/);
    if (!m) continue;
    const base = m[1];
    const dest = fileFor(base);
    const prev = byBase.get(base);
    const res = await ctx.request.get(src).catch(() => null);
    if (!res || !res.ok()) continue;
    const buf = await res.body();
    if (!prev || buf.length > prev.bytes) {
      writeFileSync(dest, buf);
      byBase.set(base, { file: dest, bytes: buf.length, fromPost: code });
    }
    if (byBase.get(base)?.fromPost === code && own < 99) own++;
  }
  console.log(code, "page imgs:", srcs.length, "| unique so far:", byBase.size);
}

const manifest = [...byBase.entries()].map(([base, v]) => ({
  base,
  file: `carousels/${base.split("_")[0]}.jpg`,
  bytes: v.bytes,
  fromPost: v.fromPost,
}));
writeFileSync(join(root, "assets-raw", "carousels-manifest.json"), JSON.stringify(manifest, null, 2));
await browser.close();
console.log("Done:", manifest.length, "unique images");
