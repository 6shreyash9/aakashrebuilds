import assert from "node:assert/strict";
import { chromium } from "playwright";
import { randomUUID } from "node:crypto";
import { readFile, mkdir } from "node:fs/promises";
import { spawn } from "node:child_process";
import postgres from "postgres";
const local = new URL(
  process.env.TEST_DATABASE_URL || process.env.DATABASE_URL,
);
assert.equal(local.hostname, "127.0.0.1");
const ctl = postgres(local.href);
const name = "press_ui_" + randomUUID().replaceAll("-", "");
await ctl.unsafe("create database " + name);
local.pathname = "/" + name;
const sql = postgres(local.href);
const base = "http://127.0.0.1:3011";
let browser, server;
try {
  await sql.unsafe(await readFile("supabase/migrations/001_store.sql", "utf8"));
  server = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-H",
      "127.0.0.1",
      "-p",
      "3011",
    ],
    {
      windowsHide: true,
      env: {
        ...process.env,
        DATABASE_URL: local.href,
        SITE_URL: base,
        LAUNCH_APPROVED: "false",
        RAZORPAY_KEY_ID: "",
        RESEND_API_KEY: "",
      },
      stdio: "inherit",
    },
  );
  browser = await chromium.launch();
  for (let i = 0; i < 30; i++) {
    if (server.exitCode !== null) throw Error("Server unavailable");
    try {
      if ((await fetch(base + "/api/inventory")).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  for (const mode of ["reduced", "noWebGL"]) {
    const page = await browser.newPage({
      reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
      viewport: { width: 360, height: 760 },
      isMobile: true,
      hasTouch: true,
    });
    if (mode === "noWebGL")
      await page.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (k, ...args) {
          return k === "webgl2" ? null : get.call(this, k, ...args);
        };
      });
    await page.goto(base + "/", { waitUntil: "networkidle" });
    assert.equal(await page.locator(".spread").count(), 4);
    await page.locator(".hero .cta").click();
    await page.waitForSelector("dialog.checkout[open]");
    assert.equal(
      await page.locator(".checkout input,.checkout textarea").count(),
      6,
    );
    await page.close();
    console.log(mode, "passed");
  }
  for (const path of [
    "terms",
    "privacy",
    "refund",
    "shipping",
    "contact",
    "orders",
  ]) {
    const r = await fetch(base + "/" + path);
    assert.equal(r.status, path === "orders" ? 401 : 200);
  }
  await sql`with orders as (insert into press.orders(buyer,amount,gateway) select '{}'::jsonb,99900,'test_'||n from press.copies returning id,gateway) update press.copies c set owner_id=o.id from orders o where o.gateway='test_'||c.n`;
  await sql`insert into press.captures(payment,order_id,action,delivered_at) select 'test_'||n,owner_id,'email',now() from press.copies`;
  await mkdir("review/sold-out", { recursive: true });
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [360, 760],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 500,
      hasTouch: width < 500,
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForSelector(".sold");
    assert.equal(await page.locator(".ribbon").count(), 0);
    await page.screenshot({ path: `review/sold-out/${width}x${height}.png` });
    await page.locator(".sold input").fill("example@example.org");
    await page.locator(".sold .cta").click();
    await page.getByText("You’re on the waitlist.").waitFor();
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await page.close();
  }
  assert.equal((await sql`select * from press.waitlist`).length, 1);
  console.log("Sold out, waitlist and policies passed");
} finally {
  if (browser) await browser.close();
  if (server && server.exitCode === null) server.kill();
  await sql.end();
  await ctl.unsafe("drop database " + name + " with (force)");
  await ctl.end();
}
