import { chromium } from "playwright";

import { execFileSync } from "node:child_process";
const film = process.argv.includes("film");
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const base = process.env.SITE_URL || "http://localhost:3000";
try {
  for (const [width, height] of [
    [film ? 1056 : 1440, film ? 660 : 900],
    [390, 844],
  ]) {
    const size = { width, height };
    const page = await browser.newPage({
      viewport: size,
      hasTouch: width < 600,
      isMobile: width < 600,
      recordVideo: { dir: "tmp/recordings", size },
    });
    await page.goto(base + (film ? "/" : "/prototype"), {
      waitUntil: "networkidle",
    });
    await page.waitForSelector(
      film ? ".film[data-ready]" : ".reader[data-ready]",
    );
    const start = await page.evaluate(() => performance.now());
    await page.waitForTimeout(film ? 2400 : 950);
    for (const step of film
      ? width === 390
        ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
        : [1, 2, 3, 4, 5, 6, 7, 8]
      : [1, 2, 3, 2]) {
      await page.evaluate(
        async ({ step, steps }) => {
          const initial = window.scrollY,
            dist =
              (step * (document.documentElement.scrollHeight - innerHeight)) /
                steps -
              initial;
          const t0 = performance.now();
          await new Promise((done) => {
            function frame(t) {
              const f = Math.max(0, Math.min(1, (t - t0) / 1940));
              window.scrollTo(
                0,
                initial + dist * (0.5 - 0.5 * Math.cos(f * Math.PI)),
              );
              if (f < 1) requestAnimationFrame(frame);
              else done();
            }
            requestAnimationFrame(frame);
          });
        },
        {
          step,
          steps: film ? (width === 390 ? 13 : 9) : width === 390 ? 7 : 3,
        },
      );
      await page.waitForTimeout(film ? 760 : 1320);
    }
    if (film)
      for (const i of [0, 2, 4, 1]) {
        await page.locator(".views button").nth(i).click();
        await page.waitForTimeout(1550);
      }
    const video = page.video();
    await page.close();
    execFileSync("ffmpeg", [
      "-v",
      "error",
      "-y",
      "-ss",
      String(start / 1000),
      "-i",
      await video.path(),
      "-an",
      "-c:v",
      "libx264",
      "-crf",
      "17",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      `review/${film ? "film" : "turn"}-${width}.mp4`,
    ]);
  }
} finally {
  await browser.close();
}
