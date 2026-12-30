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
    const steps = stage.querySelectorAll(".rail button").length - 1;
    const distance =
      (document.documentElement.scrollHeight - innerHeight - start) / steps;
    return start + 2.2 * distance;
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
  await page.reload();
  await page.waitForSelector(".film[data-ready]");
  await page.waitForSelector(".curtain", { state: "hidden" });
  const film = await page.locator(".film").boundingBox();
  assert.ok(
    film && film.height > 0 && film.height <= page.viewportSize().height,
    "Reload must pin one viewport, not the combined height of every scene",
  );
  await page.locator(".menu-toggle").click();
  await page.locator(".contents-list button").nth(1).click();
  await page.waitForFunction(() => {
    const heading = document.querySelector(".caution h2");
    const rect = heading.getBoundingClientRect();
    return (
      getComputedStyle(heading).visibility === "visible" &&
      rect.top > 0 &&
      rect.bottom <= innerHeight
    );
  });
  assert.deepEqual(errors, []);
  console.log("Mobile page-resume and reload recovery passed");
} finally {
  await browser.close();
}
