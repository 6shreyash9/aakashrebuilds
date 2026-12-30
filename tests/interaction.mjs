import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
try {
  for (const mobile of process.argv[2] ? [true] : [false, true]) {
    const p = await b.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1220, height: 800 },
      hasTouch: mobile,
      isMobile: mobile,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      console.log("error", e.message);
      errors.push(e);
    });
    await p.goto(process.env.SITE_URL || "http://localhost:3000/");
    await p.waitForSelector(".film[data-ready]");
    await p.waitForTimeout(2100);
    const state = async () =>
      console.log(
        await p.evaluate(() => [
          location.pathname,
          scrollY,
          document.querySelector(".film")?.dataset.scene,
          document.querySelector(".joint") !== null,
        ]),
      );
    const rail = p.locator(".rail button");
    const checked = async (i) => {
      await p.waitForFunction(
        (i) =>
          document
            .querySelectorAll(".rail button")
            [i]?.getAttribute("aria-current") === "true",
        i,
        { timeout: 8500 },
      );
      await p.waitForTimeout(1000);
      await state();
    };
    const sensitivity = await p.evaluate(() => {
      const steps = document.querySelectorAll(".rail button").length - 1;
      const baseline = Math.max(
        530,
        document.querySelector(".film").clientHeight * 0.96,
      );
      return (
        (baseline * steps) /
        (document.documentElement.scrollHeight - innerHeight)
      );
    });
    assert.ok(Math.abs(sensitivity - (mobile ? 0.92 : 1)) < 0.003);
    // Verify the hosted checkout handoff without leaving the film or contacting Razorpay.
    const paymentLink = "https://rzp.io/rzp/*";
    await p.route(paymentLink, (route) => route.fulfill({ status: 204 }));
    async function checkPaymentLink(selector) {
      const [request] = await Promise.all([
        p.waitForRequest(paymentLink, { timeout: 5000 }),
        p.locator(selector).click(),
      ]);
      assert.ok(request.isNavigationRequest());
    }
    await checkPaymentLink(".lead .cta");
    const dev = await p.context().newCDPSession(p);
    async function drag(x, y, dx, dy, touch) {
      if (!touch) {
        await p.mouse.move(x, y);
        await p.mouse.down();
        await p.mouse.move(x + dx, y + dy, { steps: 9 });
        await p.mouse.up();
      } else {
        for (let i = 0; i <= 9; i++)
          await dev.send("Input.dispatchTouchEvent", {
            type: i ? "touchMove" : "touchStart",
            touchPoints: [{ x: x + (i * dx) / 9, y: y + (i * dy) / 9 }],
          });
        await dev.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
      }
    }
    if (!mobile) {
      await p.mouse.wheel(0, 120);
      await p.waitForTimeout(3500);
      await state();
      await checked(1);
      await p.locator(".caution a").click();
      await checked(2);
      await p.mouse.wheel(0, -160);
      await checked(1);
    } else {
      await p.locator(".scroll-cue").tap();
      await checked(1);
    }
    await p.locator(".menu-toggle").click();
    await p.keyboard.press("Escape");
    await p.waitForSelector(".contents", { state: "hidden" });
    await p.locator(".menu-toggle").click();
    await p
      .locator(".contents-list button")
      .filter({ hasText: "See What People Leak" })
      .click();
    await checked(3);
    await checkPaymentLink(".ribbon");
    await rail.nth(mobile ? 12 : 8).click();
    await p.waitForTimeout(3000);
    await checked(mobile ? 12 : 8);
    const rect = await p.locator(".dock").boundingBox();
    const x = rect.x + rect.width * 0.6,
      y = rect.y + rect.height * 0.5;
    await drag(x, y, -143, 0, mobile);
    await p.waitForTimeout(500);
    assert.equal(
      await p.locator(".views button").first().getAttribute("aria-pressed"),
      "true",
    );
    assert.equal(await p.locator("dialog[open]").count(), 0);
    await p.locator(".views button").nth(3).click();
    await p.waitForTimeout(1000);
    await p.locator(".dock").click();
    await p.waitForSelector(".magnify[open] img");
    await p.locator(".lens").dblclick();
    assert.ok((await p.locator(".enlarged").boundingBox()).height > 900);
    await p.locator(".magnify .close").click();
    if (mobile) {
      await p.waitForTimeout(200);
      await drag(x, y, 0, -155, true);
      for (let j = 0; j < 6; j++) {
        await p.waitForTimeout(400);
        await state();
      }
    } else await p.mouse.wheel(0, 880);
    await checked(mobile ? 13 : 9);
    await p.locator(".wordmark").click();
    await p.waitForTimeout(3400);
    await checked(0);
    assert.equal(errors.length, 0);
    await p.close();
  }
} finally {
  await b.close();
}
