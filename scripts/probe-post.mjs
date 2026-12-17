import { chromium } from "playwright-core";
const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true, args: ["--no-sandbox"],
});
const ctx = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36",
  viewport: { width: 1400, height: 1000 },
});
const page = await ctx.newPage();
await page.goto("https://www.instagram.com/minkaespacios/p/DfmNKA3EWA0/", { waitUntil: "domcontentloaded", timeout: 60000 });
await page.waitForTimeout(4000);
const info = await page.evaluate(() => {
  const btns = [...document.querySelectorAll("button")].map((b) => b.getAttribute("aria-label")).filter(Boolean);
  const imgs = [...document.images].map((i) => i.src.split("?")[0]).filter((s) => s.includes("t51.82787-15"));
  return { btns: [...new Set(btns)], imgs };
});
console.log("BUTTONS:", JSON.stringify(info.btns));
console.log("IMGS:", info.imgs.length);
info.imgs.forEach((s, i) => console.log(i, s));
await browser.close();
