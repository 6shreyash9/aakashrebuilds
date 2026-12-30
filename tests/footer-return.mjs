import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 384, height: 832 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(process.env.SITE_URL || "http://localhost:3000/");
  await page.waitForSelector(".film[data-ready]");
  await page.waitForSelector(".curtain", { state: "hidden" });
  const footer = page.locator('.film[data-scene="Author"]');
  const offer = page.locator('.film[data-scene="Founding edition"]');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await footer.waitFor();
  await page.waitForTimeout(2000);
  // A short rebound near the bottom should restart the reading time.
  const delay = await page.evaluate(async () => {
    const scrolled = new Promise((resolve) =>
      window.addEventListener("scroll", resolve, { once: true }),
    );
    window.scrollBy(0, -70);
    await scrolled;
    const start = performance.now();
    const y = window.scrollY;
    return new Promise((resolve) => {
      window.addEventListener("scroll", () => {
        if (window.scrollY < y) resolve(performance.now() - start);
      });
      setTimeout(() => resolve(Infinity), 19000);
    });
  });
  assert.ok(delay >= 14950 && delay < 19000, `Return started at ${delay} ms`);
  await offer.waitFor({ timeout: 4000 });
  console.log(`Footer returned to the offer after ${Math.round(delay)} ms`);

  await page.locator(".rail button").last().tap();
  await footer.waitFor();
  await page.waitForTimeout(1100);
  await page.locator(".rail button").nth(-2).tap();
  await offer.waitFor({ timeout: 3500 });
  assert.deepEqual(errors, []);
  console.log("Manual return works during the delay");
} finally {
  await browser.close();
}
