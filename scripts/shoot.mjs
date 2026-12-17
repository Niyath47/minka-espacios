// Screenshots the built site (preview server) at desktop + mobile, full page and sections.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "shots");
mkdirSync(out, { recursive: true });
const URL = "http://127.0.0.1:4173/";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox"],
});
const errors = [];

async function shoot(name, viewport, isMobile) {
  const ctx = await browser.newContext({ viewport, isMobile, deviceScaleFactor: 1, userAgent: isMobile ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15" : undefined });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") errors.push(`${name}: ${m.text()}`); });
  page.on("pageerror", (e) => errors.push(`${name}: PAGEERROR ${e.message}`));
  page.on("requestfailed", (r) => errors.push(`${name}: REQFAIL ${r.url().slice(0, 120)} ${r.failure()?.errorText}`));
  await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });
  await page.screenshot({ path: join(out, `${name}-hero.png`) });
  // trigger reveal animations through the page
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
  await page.screenshot({ path: join(out, `${name}-full.png`), fullPage: true });
  for (const id of ["proyectos", "servicios", "proceso", "showroom", "contacto"]) {
    const el = page.locator(`#${id}`);
    if (await el.count()) {
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(700);
      await page.screenshot({ path: join(out, `${name}-${id}.png`) });
    }
  }
  await ctx.close();
  console.log(name, "done");
}

await shoot("desktop", { width: 1440, height: 900 }, false);
await shoot("mobile", { width: 390, height: 844 }, true);
console.log("ERRORS:\n" + (errors.length ? errors.join("\n") : "none"));
await browser.close();
