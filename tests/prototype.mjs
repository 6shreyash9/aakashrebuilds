import assert from "node:assert/strict";
export async function prototypeShots(page, shot, width) {
  await page.waitForSelector(".reader[data-ready]", { timeout: 6000 });
  const mobile = width < 600;
  const steps = mobile ? 7 : 3;
  const go = async (n) => {
    await page.evaluate(
      (f) =>
        window.scrollTo(
          0,
          Math.round((document.documentElement.scrollHeight - innerHeight) * f),
        ),
      n / steps,
    );
    await page.waitForTimeout(240);
  };
  for (let i = 0; i <= steps; i++) {
    await go(i);
    await shot(2 * i + "-rest");
    assert.equal(
      await page.locator(".codex>.leaf:visible").count(),
      mobile ? 1 : 2,
    );
    if (i === steps) break;
    await go(i + 0.09 + 0.81 * 0.72 * (mobile ? 0.29 : 0.36));
    assert.equal(await page.locator(".joint").count(), mobile ? 8 : 14);
    await shot(2 * i + 1 + "-turn");
    if (!mobile) {
      await go(i + 0.09 + 0.81 * 0.72 * 0.69);
      await shot(2 * i + 1 + "-verso");
    }
  }
  await go(0);
  assert.ok(
    await page
      .locator(".codex>.leaf:visible")
      .first()
      .innerText()
      .then((x) => x.includes("PART I")),
  );
  await page.locator(".ribbon").click();
  await page.waitForSelector("dialog.checkout[open]");
  await page.locator(".checkout .close").click();
}
