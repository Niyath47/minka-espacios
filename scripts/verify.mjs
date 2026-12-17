import { chromium } from "playwright-core";

const URL = "http://127.0.0.1:4173/";
const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox"],
});
const results = [];
const ok = (name, cond, extra = "") => results.push(`${cond ? "PASS" : "FAIL"} ${name} ${extra}`);

// --- Mobile: menu + form ---
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await page.waitForTimeout(400);
  const menuVisible = await page.locator('nav[aria-label="Menú móvil"] a[href="#proyectos"]').isVisible();
  ok("mobile menu opens", menuVisible);
  await page.locator('nav[aria-label="Menú móvil"] a[href="#contacto"]').click();
  await page.waitForTimeout(600);
  // empty submit -> validation error
  await page.getByRole("button", { name: /Enviar por WhatsApp/ }).click();
  await page.waitForTimeout(300);
  const errText = await page.locator('[role="alert"]').innerText().catch(() => "");
  ok("form validation error on empty name", /nombre/i.test(errText), `(${errText})`);
  // valid submit -> popup to wa.me with composed message
  await page.fill("#nombre", "Lucía");
  await page.fill("#mensaje", "Necesito una banquette para un restaurante");
  const popupP = page.waitForEvent("popup", { timeout: 8000 }).catch(() => null);
  await page.getByRole("button", { name: /Enviar por WhatsApp/ }).click();
  const popup = await popupP;
  if (popup) {
    const u = decodeURIComponent(popup.url());
    // wa.me redirects to api.whatsapp.com/send/?phone=... — accept either host.
    ok("WhatsApp compose URL", (u.startsWith("https://wa.me/34620300089") || u.startsWith("https://api.whatsapp.com/send/?phone=34620300089")) && u.includes("Lucía") && u.includes("banquette"), u.slice(0, 140));
    await popup.close();
  } else {
    ok("WhatsApp compose URL", false, "(no popup captured)");
  }
  await ctx.close();
}

// --- Desktop: rail + process sticky ---
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });
  await page.locator("#proyectos").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const rail = page.locator('[aria-label^="Galería de proyectos"]');
  const before = await rail.evaluate((el) => el.scrollLeft);
  await page.getByRole("button", { name: "Ver proyectos siguientes" }).click();
  await page.waitForTimeout(900);
  const after = await rail.evaluate((el) => el.scrollLeft);
  ok("project rail next arrow scrolls", after > before + 50, `(${before} -> ${after})`);

  // process: scroll Fabricación step into center, sticky img should be craftsman
  const step3 = page.locator('article[data-index="2"]');
  await step3.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  const activeImg = page.locator('#proceso img[aria-hidden="false"]').first();
  const src = await activeImg.getAttribute("src").catch(() => "");
  ok("process sticky image follows step", (src || "").includes("taller-craftsman"), `(src=${src})`);
  const velvetText = await page.evaluate(() =>
    [...document.images].filter((i) => (i.getAttribute("src") || "").includes("velvet-burdeos")).length
  );
  ok("no text-baked velvet image used", velvetText === 0);
  ok("no page errors (desktop)", errs.length === 0, errs.join(" | "));
  await ctx.close();
}

console.log(results.join("\n"));
await browser.close();
