import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch();
const base = process.env.SITE_URL || "http://localhost:3000";
const phase = process.argv[2] || "store";
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [360, 760],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 600,
      hasTouch: width < 600,
    });
    const path = `review/${phase}/${width}x${height}`;
    fs.mkdirSync(path, { recursive: true });
    page.on("pageerror", (e) => console.log(e.message));
    const shot = async (n) => {
      await page.waitForTimeout(220);
      await page.screenshot({ path: path + "/" + n + ".png" });
    };
    await page.goto(base + (phase === "store" ? "/?static=1" : "/prototype"), {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    page.on("console", (msg) => {
      if (msg.type() === "error") console.warn(msg.text().slice(0, 150));
    });
    console.log(
      width,
      await page.evaluate(() => [
        document.documentElement.scrollWidth,
        ...Array.from(
          document.querySelectorAll(".scene"),
          (e) => e.offsetHeight,
        ),
      ]),
    );
    if (phase === "store") {
      for (const [i, selector] of [
        ".hero",
        ".warning",
        "#spread-1",
        "#spread-2",
        "#spread-3",
        "#spread-4",
        ".offer",
        "footer",
      ].entries()) {
        await page
          .locator(selector)
          .evaluate((el) => el.scrollIntoView({ block: "start" }));
        await shot(i + "-" + selector.replace(/[.#]/, ""));
        if (width < 600 && [1, 6].includes(i)) {
          await page
            .locator(selector)
            .evaluate((el) => el.scrollIntoView({ block: "end" }));
          await shot(i + "-end");
        }
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator(".hero .cta").click();
      await shot("checkout");
      await page.locator(".checkout .close").click();
      for (const s of ["Spine", "Back", "Front"])
        await page.locator(".hero .tabs button").getByText(s).click();
      await page.locator(".hero .jacket").click();
      await page.waitForSelector(".zoom img");
      await page.locator(".zoom[open] .close").click();
    } else {
      const { prototypeShots } = await import("./prototype.mjs");
      await prototypeShots(page, shot, width);
    }
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await page.close();
  }
} finally {
  await browser.close();
}
