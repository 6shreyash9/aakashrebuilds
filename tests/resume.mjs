import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({
  args: [
    "--enable-unsafe-swiftshader",
    "--use-gl=angle",
    "--use-angle=swiftshader",
  ],
});
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(process.env.SITE_URL || "http://localhost:3000/");
  await page.waitForSelector(".film[data-ready]");

  const target = await page.evaluate(() => {
    const stage = document.querySelector(".film");
    const start =
      stage.getBoundingClientRect().top +
      window.scrollY -
      document.querySelector("header").offsetHeight;
    return start + 2.2 * Math.max(530, stage.clientHeight * 0.96);
  });
  await page.evaluate((y) => {
    let hidden = false;
    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => hidden,
    });
    hidden = true;
    document.dispatchEvent(new Event("visibilitychange"));
    window.scrollTo(0, y);
    hidden = false;
    document.dispatchEvent(new Event("visibilitychange"));
  }, target);

  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector(".reading")).visibility ===
      "visible",
  );
  assert.ok(
    ["Front", "Part I"].includes(
      await page.locator(".film").getAttribute("data-scene"),
    ),
  );
  assert.deepEqual(errors, []);
  console.log("Mobile page-resume recovery passed");
} finally {
  await browser.close();
}
