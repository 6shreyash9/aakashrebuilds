import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHmac, randomUUID } from "node:crypto";
import postgres from "postgres";
import { db, buyer, reserve, capture, inventory } from "../lib/store";
import { POST, GET } from "../app/api/[action]/route";
import * as admin from "../app/orders/route";
test("Isolated local Postgres · checkout, concurrency, expiry and settlement", async (t) => {
  const url = new URL(
    process.env.TEST_DATABASE_URL || process.env.DATABASE_URL!,
  );
  assert.equal(url.hostname, "127.0.0.1", "Only local test databases allowed");
  const ctl = postgres(url.href);
  const name = "press_test_" + randomUUID().replaceAll("-", "");
  await ctl.unsafe("create database " + name);
  url.pathname = "/" + name;
  Object.assign(process.env, {
    DATABASE_URL: url.href,
    RAZORPAY_KEY_ID: "rzp_test_local",
    RAZORPAY_KEY_SECRET: "key",
    RAZORPAY_WEBHOOK_SECRET: "webhook",
    RESEND_API_KEY: "fake",
    MAIL_FROM: "test@example.org",
    SITE_URL: "http://localhost:3000",
    SHIPPING_PAISE: "0",
    BOOK_PRICE_PAISE: "99900",
    ADMIN_PASSWORD: "test-only-strong-password",
    CRON_SECRET: "local",
  });
  const sql = db();
  t.after(async () => {
    await sql.end();
    await ctl.unsafe("drop database " + name);
    await ctl.end();
  });
  await sql.unsafe(await readFile("supabase/migrations/001_store.sql", "utf8"));
  const data = buyer.parse({
    name: "=test",
    email: "a@example.org",
    phone: "9999999999",
    address: "test road, 43",
    pin: "123456",
    state: "Assam",
  });
  const origin = process.env.SITE_URL!;
  const req = (path: string, data: object, extra = {}) =>
    new Request(origin + path, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { origin, "content-type": "application/json", ...extra },
    });
  const send = (action: string, data: object, extra = {}) =>
    POST(req("/api/" + action, data, extra), {
      params: Promise.resolve({ action }),
    });
  const sign = (s: string, k = "key") =>
    createHmac("sha256", k).update(s).digest("hex");
  const payment = {
    id: "pay_1",
    order_id: "order_1",
    amount: 99900,
    currency: "INR" as const,
    status: "captured" as const,
  };
  let emails = 0,
    refunds = 0,
    fail = false;
  t.mock.method(
    globalThis,
    "fetch",
    async (path: string, init: RequestInit) => {
      const body = JSON.parse(String(init.body || "{}"));
      if (path.endsWith("/orders"))
        return Response.json({
          id: "order_1",
          amount: body.amount,
          currency: body.currency,
        });
      if (path.endsWith("/payments/pay_1")) return Response.json(payment);
      if (path.endsWith("/emails")) {
        assert.match(body.html, /press.jpg/);
        assert.match(body.subject, /#001/);
        emails++;
        return Response.json({ id: "mail" });
      }
      if (path.endsWith("/refund")) {
        assert.equal(
          new Headers(init.headers).get("X-Refund-Idempotency"),
          "unsaid-pay_late",
        );
        refunds++;
        return Response.json({ id: "rfnd" }, { status: fail ? 503 : 200 });
      }
      throw Error("Unexpected fetch");
    },
  );
  await t.test(
    "Server price, India PIN, forged signatures and duplicate webhook",
    async () => {
      assert.equal((await send("order", { ...data, total: 1 })).status, 409);
      assert.equal(
        (await send("order", { ...data, total: 99900, pin: "000000" })).status,
        400,
      );
      const order = await (
        await send("order", { ...data, total: 99900 })
      ).json();
      assert.equal(order.n, 1);
      assert.equal(order.amount, 99900);
      const event = {
        event: "payment.captured",
        payload: { payment: { entity: payment } },
      };
      const proof = {
        id: order.id,
        razorpay_order_id: order.gateway,
        razorpay_payment_id: payment.id,
        razorpay_signature: "bad",
      };
      assert.equal((await send("verify", proof)).status, 401);
      assert.equal((await send("webhook", event)).status, 401);
      assert.equal((await inventory()).sold, 0);
      proof.razorpay_signature = sign("order_1|pay_1");
      const responses = await Promise.all([
        send("verify", proof),
        ...Array.from({ length: 8 }, () =>
          send("webhook", event, {
            "x-razorpay-signature": sign(JSON.stringify(event), "webhook"),
          }),
        ),
      ]);
      assert.ok(responses.every((r) => r.status === 200));
      assert.equal(emails, 1);
      assert.deepEqual(await inventory(), { left: 99, next: 2, sold: 1 });
    },
  );
  await t.test("Admin gate, escaped CSV and dispatch", async () => {
    const url = origin + "/orders";
    const authorization =
      "Basic " +
      Buffer.from("admin:" + process.env.ADMIN_PASSWORD).toString("base64");
    assert.equal((await admin.GET(new Request(url))).status, 401);
    const res = await admin.GET(
      new Request(url + "?csv", { headers: { authorization } }),
    );
    assert.match(await res.text(), /"001","'=test"/);
    const [o] = await sql`select id from press.orders where gateway='order_1'`;
    assert.equal(
      (
        await admin.POST(
          new Request(url, {
            method: "POST",
            headers: { authorization, origin },
            body: new URLSearchParams({ id: o.id }),
          }),
        )
      ).status,
      303,
    );
    assert.ok(
      (await sql`select dispatched_at from press.orders where id=${o.id}`)[0]
        .dispatched_at,
    );
  });
  await t.test(
    "Expired hold, 115 simultaneous requests, no overselling",
    async () => {
      const late = await reserve(data, 99900);
      await sql`update press.orders set gateway='order_late' where id=${late!.id}`;
      await sql`update press.copies set expires=now()-interval '1 second' where n=2`;
      assert.equal((await inventory()).next, 2);
      const claims = (
        await Promise.all(
          Array.from({ length: 115 }, () => reserve(data, 99900)),
        )
      ).filter((x) => x !== null);
      assert.equal(claims.length, 99);
      assert.equal(new Set(claims.map((x) => x.n)).size, 99);
      assert.deepEqual(await inventory(), { left: 0, next: null, sold: 1 });
      assert.equal((await send("waitlist", data)).status, 409);
      await sql`update press.orders o set gateway='order_'||n from press.copies c where c.owner_id=o.id and n>1`;
      await Promise.all(
        claims.map(({ n }) =>
          capture({ ...payment, id: "pay_" + n, order_id: "order_" + n }),
        ),
      );
      assert.deepEqual(await inventory(), { left: 0, next: null, sold: 100 });
      assert.equal((await send("waitlist", data)).status, 200);
      assert.equal(
        (await send("order", { ...data, total: 99900 })).status,
        409,
      );
    },
  );
  await t.test(
    "Late capture, retry and replay produce one successful refund",
    async () => {
      const event = {
        event: "payment.captured",
        payload: {
          payment: {
            entity: { ...payment, id: "pay_late", order_id: "order_late" },
          },
        },
      };
      const hook = () =>
        send("webhook", event, {
          "x-razorpay-signature": sign(JSON.stringify(event), "webhook"),
        });
      fail = true;
      assert.equal((await hook()).status, 503);
      fail = false;
      await sql`update press.captures set delivered_at=now() where action='email'`;
      assert.equal(
        (
          await GET(
            new Request(origin + "/api/retry", {
              headers: { authorization: "Bearer local" },
            }),
            { params: Promise.resolve({ action: "retry" }) },
          )
        ).status,
        200,
      );
      assert.equal((await hook()).status, 200);
      assert.equal(refunds, 2);
      assert.equal((await inventory()).sold, 100);
    },
  );
});
