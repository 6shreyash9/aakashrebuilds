import { createHmac, timingSafeEqual } from "node:crypto";
import { capture, db, payment } from "./store";
export function equal(a: string, b?: string) {
  if (!a || !b) return false;
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
export function signed(raw: string, sig: string | null, key?: string) {
  return (
    !!key &&
    equal(createHmac("sha256", key).update(raw).digest("hex"), sig ?? "")
  );
}
export async function razor(path: string, body?: object, key?: string) {
  const e = process.env;
  const auth = Buffer.from(
    `${e.RAZORPAY_KEY_ID}:${e.RAZORPAY_KEY_SECRET}`,
  ).toString("base64");
  const res = await fetch("https://api.razorpay.com/v1/" + path, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: "Basic " + auth,
      "Content-Type": "application/json",
      ...(key ? { "X-Refund-Idempotency": key } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw Error("Payment provider unavailable");
  return res.json();
}
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
async function sendEmail(to: string, subject: string, html: string, key: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: "Bearer " + process.env.RESEND_API_KEY,
      "Content-Type": "application/json",
      "Idempotency-Key": key,
    },
    body: JSON.stringify({
      from: process.env.MAIL_FROM,
      to: [to],
      subject,
      html,
    }),
  });
  if (!res.ok) throw Error("Mail unavailable");
  const receipt = await res.json();
  if (!receipt?.id) throw Error("No mail receipt");
  return receipt;
}
export async function deliver(id: string) {
  const sql = db();
  const [job] =
    await sql`update press.captures set lease=now()+interval '1 minute'
 where payment=${id} and delivered_at is null and (lease is null or lease<now()) returning *`;
  if (!job) return;
  try {
    const [order] =
      await sql`select buyer->>'email' as email,buyer->>'name' as name,buyer->>'phone' as phone,buyer->>'address' as address,buyer->>'state' as state,buyer->>'pin' as pin,amount,n from press.orders o left join press.copies c on c.owner_id=o.id where o.id=${job.order_id}`;
    const key = "unsaid-" + id;
    let receiptId: string;
    if (job.action === "refund") {
      const receipt = await razor(
        `payments/${id}/refund`,
        { amount: order.amount, speed: "normal", receipt: key },
        key,
      );
      if (!receipt?.id) throw Error("No refund receipt");
      receiptId = receipt.id;
    } else {
      const n = String(order.n).padStart(3, "0");
      const buyerReceipt = await sendEmail(
        order.email,
        `The Unsaid · Copy #${n} of 100`,
        `<div style="background:#0d0d0d;color:#f3ece0;text-align:center;padding:32px;font:19px Georgia"><img src="${process.env.SITE_URL}/press.jpg" alt="The Unsaid by Aakash Dilliwar" width="180"><h1>Copy #${n} of 100</h1><p>Your payment for The Unsaid is confirmed.</p><p>Founding Edition · Signed A5 paperback</p><p>Dispatched in order of claim.</p></div>`,
        key,
      );
      const adminEmail = process.env.SELLER_NOTIFICATION_EMAIL;
      if (!adminEmail) throw Error("Order notification email is not configured");
      const adminReceipt = await sendEmail(
        adminEmail,
        `Paid order · Copy #${n} · The Unsaid`,
        `<div style="font:16px Arial,sans-serif"><h1>Paid book order · Copy #${n} of 100</h1><p><strong>Name to sign it to:</strong> ${escapeHtml(order.name)}</p><p><strong>Email:</strong> ${escapeHtml(order.email)}</p><p><strong>Phone:</strong> ${escapeHtml(order.phone)}</p><p><strong>Address:</strong><br>${escapeHtml(order.address).replaceAll("\n", "<br>")}<br>${escapeHtml(order.state)} ${escapeHtml(order.pin)}</p><p><strong>Total paid:</strong> ₹${(order.amount / 100).toLocaleString("en-IN")}</p></div>`,
        key + "-admin",
      );
      receiptId = `${buyerReceipt.id},${adminReceipt.id}`;
    }
    await sql`update press.captures set delivered_at=now(),provider_id=${receiptId} where payment=${id}`;
  } catch (error) {
    await sql`update press.captures set lease=null where payment=${id}`;
    throw error;
  }
}
export async function settle(data: unknown) {
  const p = payment.parse(data);
  const action = await capture(p);
  if (action) await deliver(p.id);
  return action;
}
