import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const base = process.env.SITE_URL || "http://localhost:3000";
try {
  for (const width of process.argv[2] ? [+process.argv[2]] : [1440, 390, 360]) {
    const mobile = width < 760;
    const height =
      width === 1440 ? 900 : width === 390 ? 844 : width === 360 ? 760 : 768;
    const dir = "review/interface/" + width + "x" + height;
    fs.mkdirSync(dir, { recursive: true });
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: mobile,
      hasTouch: mobile,
    });
    page.setDefaultTimeout(18000);
    page.on("console", (m) => {
      if (m.type() === "error" || m.type() === "warning")
        console.log(m.type(), m.text().slice(0, 230));
    });
    page.on("pageerror", (e) => console.log("error", e.message.slice(0, 350)));
    await page.goto(base, { waitUntil: "domcontentloaded", timeout: 50000 });
    const shot = async (name) => {
      await page.screenshot({ path: dir + "/" + name + ".png" });
      console.log(
        width,
        name,
        await page.evaluate(() => [
          scrollY,
          document.querySelector(".film")?.dataset.scene,
        ]),
      );
    };
    try {
      await page.waitForSelector(".film[data-ready]", { timeout: 35000 });
    } catch (e) {
      await shot("error");
      throw e;
    }
    await page.waitForTimeout(2000);
    if (process.argv[3] !== "offer") await shot("00-hero");
    if (!process.argv[3] || process.argv[3] === "brief") {
      await page.locator(".menu-toggle").click();
      await page.waitForTimeout(900);
      await shot("contents");
      await page.locator(".contents .close").click();
    }
    const last = mobile ? 13 : 9;
    const go = async (n, delay = 440) => {
      await page.evaluate(
        (f) =>
          window.scrollTo(
            0,
            Math.round(
              f * (document.documentElement.scrollHeight - innerHeight),
            ),
          ),
        n / last,
      );
      await page.waitForTimeout(delay);
    };
    if (process.argv[3] === "offer") {
      const active = await page.evaluate(() =>
        window.setInterval(() => window.dispatchEvent(new Event("scroll")), 60),
      );
      for (const progress of [0.55, 0.72, 1]) {
        await go(last - 2 + progress, 750);
        if (progress === 0.72) {
          const visible = await page.locator(".details").evaluate((el) => getComputedStyle(el).clipPath);
          console.log("Offer reveal",visible);
          assert.ok(visible.includes("%") && !visible.includes("100%"));
        }
        const name =
          progress === 0.55
            ? String(last - 2).padStart(2, "0") + "-turn"
            : progress === 1
              ? String(last - 1).padStart(2, "0") + "-rest"
              : "offer-reveal";
        await shot(name);
      }
      await page.evaluate((id) => clearInterval(id), active);
    } else if (process.argv[3] === "opening") {
      const hold = await page.evaluate(() =>
        window.setInterval(() => window.dispatchEvent(new Event("scroll")), 60),
      );
      for (const [progress, name] of [
        [0.195, "00-seam"],
        [0.277, "00-turn"],
        [0.4, "00-rise"],
      ]) {
        await go(progress, 440);
        await shot(name);
      }
      await page.evaluate((id) => clearInterval(id), hold);
    } else if (process.argv[3] === "turns") {
      // Keep the wheel gesture active until Chromium has actually painted the requested intermediate frame.
      const active = await page.evaluate(() =>
        window.setInterval(() => window.dispatchEvent(new Event("scroll")), 60),
      );
      for (let i = 0; i < last; i++) {
        const f =
          i === 0
            ? 0.3
            : i === 1
              ? 0.51
              : i === 2
                ? 0.34
                : i < last - 3
                  ? 0.305
                  : i === last - 3
                    ? 0.42
                    : 0.64;
        await go(i + f, 480);
        await shot(String(i).padStart(2, "0") + "-turn");
      }
      await page.evaluate((id) => clearInterval(id), active);
    } else if (process.argv[3] === "brief") {
      for (const i of [1, 2, 3, last - 1, last]) {
        await go(i, 870);
        await shot("b" + i);
      }
    } else {
      const hold = await page.evaluate(() =>
        window.setInterval(() => window.dispatchEvent(new Event("scroll")), 60),
      );
      for (let i = 0; i < last; i++) {
        const label = String(i).padStart(2, "0");
        await go(
          i +
            (i === 0
              ? 0.39
              : i === 1
                ? 0.4
                : i === 2
                  ? 0.32
                  : i < last - 3
                    ? 0.28
                    : 0.55),
          480,
        );
        await shot(label + "-turn");
        await go(i + 1, 760);
        await shot(String(i + 1).padStart(2, "0") + "-rest");
      }
      await page.evaluate((id) => clearInterval(id), hold);
      await page
        .locator(".rail button")
        .nth(last - 1)
        .click();
      await page.waitForTimeout(1550);
      for (const n of ["3D", "Front", "Spine", "Back", "Full wrap"]) {
        await page
          .locator(".views button")
          .getByText(n, { exact: true })
          .click();
        await page.waitForTimeout(1080);
        await shot("view-" + n);
      }
      await page.locator(".dock").click();
      await page.waitForSelector("dialog.magnify[open] img");
      await page.waitForTimeout(550);
      await shot("zoom");
      await page.locator(".magnify .close").click();
      await page.locator(".details .cta").click();
      await page.waitForSelector(".checkout[open]");
      await shot("checkout");
      await page.locator(".checkout .close").click();
      await go(0, 1200);
      await shot("reverse");
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
    }
    await page.close();
  }
} finally {
  await browser.close();
}
