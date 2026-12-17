// Serves dist/ under a /minka-espacios/ subpath (like GitHub Pages) and
// verifies the app boots and images load. Also re-checks root preview.
import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".xml": "application/xml", ".txt": "text/plain" };

const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p === "/minka-espacios" || p === "/minka-espacios/") p = "/minka-espacios/index.html";
  if (!p.startsWith("/minka-espacios/")) { res.writeHead(404); return res.end("nf"); }
  const file = join(dist, p.slice("/minka-espacios/".length));
  if (!existsSync(file) || statSync(file).isDirectory()) { res.writeHead(404); return res.end("nf: " + file); }
  res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(4199, r));

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true, args: ["--no-sandbox"],
});
for (const [label, url] of [
  ["subpath /minka-espacios/", "http://127.0.0.1:4199/minka-espacios/"],
  ["root preview :4173", "http://127.0.0.1:4173/"],
]) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 800 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("requestfailed", (rq) => errs.push("REQFAIL " + rq.url()));
  page.on("response", (rs) => { if (rs.status() >= 400) errs.push(rs.status() + " " + rs.url()); });
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);
  const check = await page.evaluate(() => ({
    hasText: document.body.innerText.includes("Muebles hechos"),
    imgs: [...document.images].slice(0, 6).map((i) => ({ ok: i.complete && i.naturalWidth > 0, src: i.src.split("/").slice(-2).join("/") })),
  }));
  console.log(`${label}: hasText=${check.hasText} imgsOk=${check.imgs.filter((i) => i.ok).length}/${check.imgs.length} errors=${errs.length ? errs.join(" | ") : "none"}`);
  await ctx.close();
}
server.close();
await browser.close();
