// Downloads Minka Espacios photos from Instagram profile + Google Maps listing.
// Uses the locally installed Chrome via playwright-core (no browser download).
import { chromium } from "playwright-core";
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const igDir = join(root, "assets-raw", "ig");
const gmDir = join(root, "assets-raw", "google");
mkdirSync(igDir, { recursive: true });
mkdirSync(gmDir, { recursive: true });

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox"],
});
const ctx = await browser.newContext({ userAgent: UA, viewport: { width: 1400, height: 1000 } });
const page = await ctx.newPage();

async function download(url, dest) {
  const res = await ctx.request.get(url, { headers: { Referer: "https://www.instagram.com/" } }).catch(() => null);
  if (!res || !res.ok()) return { url, dest, ok: false, status: res ? res.status() : 0 };
  const buf = await res.body();
  writeFileSync(dest, buf);
  return { url, dest, ok: true, bytes: buf.length };
}

// ---- Instagram profile ----
await page.goto("https://www.instagram.com/minkaespacios/", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(4000);
for (let i = 0; i < 3; i++) {
  await page.evaluate(() => window.scrollBy(0, 1600));
  await page.waitForTimeout(1500);
}
const igData = await page.evaluate(() => {
  const imgs = [...document.images]
    .map((i) => ({ src: i.src, alt: i.alt || "" }))
    .filter((x) => x.src.includes("scontent") || x.src.includes("fbcdn"));
  const links = [...document.querySelectorAll("a")]
    .map((a) => a.href)
    .filter((h) => h.includes("/p/") || h.includes("/reel/"));
  return { title: document.title, text: document.body.innerText.slice(0, 1500), imgs, links: [...new Set(links)] };
});
console.log("IG title:", igData.title, "| imgs:", igData.imgs.length, "| posts:", igData.links.length);

const seen = new Set();
const manifest = [];
let n = 0;
for (const img of igData.imgs) {
  const key = img.src.split("?")[0];
  if (seen.has(key)) continue;
  seen.add(key);
  n++;
  const kind = img.alt.includes("profile") ? "profile" : img.alt.includes("highlight") ? "highlight" : "post";
  const file = `${kind}-${String(n).padStart(2, "0")}.jpg`;
  const r = await download(img.src, join(igDir, file));
  manifest.push({ file, kind, alt: img.alt, ...r });
  console.log(file, r.ok ? r.bytes : "FAIL " + r.status, "|", img.alt.slice(0, 70));
}

// ---- Google Maps photos ----
await page.goto(
  "https://www.google.com/maps/place/Minka+Espacios/@39.3960376,-0.4067382,17z/data=!3m1!4b1!4m6!3m5!1s0xd604d31eb5d35ef:0x113ddc2cedb0e483!8m2!3d39.3960376!4d-0.4067382!16s%2Fg%2F11nk0jf9gt",
  { waitUntil: "domcontentloaded", timeout: 60000 }
);
await page.waitForTimeout(4000);
await page.getByText("See photos").first().click().catch(() => {});
await page.waitForTimeout(3000);
const gmImgs = await page.evaluate(() =>
  [...document.images]
    .map((i) => i.src)
    .filter((s) => s.includes("googleusercontent.com") && !s.includes("w26-") && !s.includes("w125-"))
);
console.log("Google imgs:", gmImgs.length);
let g = 0;
for (const src of [...new Set(gmImgs)]) {
  g++;
  const big = src.replace(/=w\d+-h\d+-k-no$/, "=w1600-h1200-k-no").replace(/=s\d+-c-mo$/, "=s512-c-mo");
  const file = `google-${String(g).padStart(2, "0")}.jpg`;
  const r = await download(big, join(gmDir, file));
  manifest.push({ file, kind: "google", src: big, ...r });
  console.log(file, r.ok ? r.bytes : "FAIL " + r.status);
}

writeFileSync(join(root, "assets-raw", "manifest.json"), JSON.stringify({ igLinks: igData.links, igText: igData.text, files: manifest }, null, 2));
await browser.close();
console.log("Done. Manifest written.");
