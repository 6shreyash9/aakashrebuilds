import { z } from "zod";
import {
  buyer,
  db,
  inventory,
  limit,
  price,
  release,
  reserve,
} from "@/lib/store";
import { deliver, equal, razor, settle, signed } from "@/lib/gateway";
type Context = { params: Promise<{ action: string }> };
export const dynamic = "force-dynamic";
const json = (data: object, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const error = (status: number) => json({ ok: false }, status);
export async function GET(req: Request, ctx: Context) {
  const { action } = await ctx.params;
  try {
    if (action === "inventory")
      return json({ ...(await inventory()), ...price() });
    if (action === "retry") {
      if (
        !process.env.CRON_SECRET ||
        !equal(
          req.headers.get("authorization") || "",
          "Bearer " + process.env.CRON_SECRET,
        )
      )
        return error(401);
      const jobs =
        await db()`select payment from press.captures where delivered_at is null and (lease is null or lease<now()) order by created_at limit 10`;
      const results = await Promise.allSettled(
        jobs.map((j) => deliver(j.payment)),
      );
      await db()`delete from press.limits where until_at<now()`;
      return results.some((r) => r.status === "rejected")
        ? error(503)
        : json({ ok: true });
    }
    return error(404);
  } catch {
    return error(503);
  }
}
const proof = z.object({
  id: z.uuid(),
  razorpay_order_id: z.string(),
  razorpay_payment_id: z.string().regex(/^pay_[a-z0-9]+$/i),
  razorpay_signature: z.string(),
});
export async function POST(req: Request, ctx: Context) {
  const { action } = await ctx.params;
  if (Number(req.headers.get("content-length")) > 65536) return error(413);
  const raw = await req.text();
  if (raw.length > 65536) return error(413);
  const env = process.env;
  try {
    if (action === "webhook") {
      if (
        !signed(
          raw,
          req.headers.get("x-razorpay-signature"),
          env.RAZORPAY_WEBHOOK_SECRET,
        )
      )
        return error(401);
      const event = JSON.parse(raw);
      if (event.event === "payment.captured")
        await settle(event.payload.payment.entity);
      return json({ ok: true });
    }
    if (
      !req.headers.get("content-type")?.startsWith("application/json") ||
      req.headers.get("origin") !== new URL(env.SITE_URL!).origin
    )
      return error(403);
    const body = JSON.parse(raw);
    const ip =
      req.headers.get("x-vercel-forwarded-for") ??
      req.headers.get("x-real-ip") ??
      "local";
    if (action === "waitlist") {
      const email = z.email().max(254).toLowerCase().parse(body.email);
      if (!(await limit("wait:" + ip, 15))) return error(429);
      if ((await inventory()).sold !== 100) return error(409);
      await db()`insert into press.waitlist values(${email}) on conflict do nothing`;
      return json({ ok: true });
    }
    if (action === "order") {
      const customer = buyer.parse(body);
      const { amount, shipping, ready } = price();
      if (!ready || shipping === null) return error(503);
      const total = amount + shipping;
      if (body.total !== total) return error(409);
      if (
        !(await limit("ip:" + ip, 8)) ||
        !(await limit("phone:" + customer.phone.slice(-10), 3)) ||
        !(await limit("email:" + customer.email, 3))
      )
        return error(429);
      const hold = await reserve(customer, total);
      if (!hold) return error(409);
      try {
        const order = await razor("orders", {
          amount: total,
          currency: "INR",
          receipt: hold.id,
        });
        if (
          !/^order_[a-z0-9]+$/i.test(order.id) ||
          order.amount !== total ||
          order.currency !== "INR"
        )
          throw Error();
        await db()`update press.orders set gateway=${order.id} where id=${hold.id}`;
        return json({
          ...hold,
          gateway: order.id,
          key: env.RAZORPAY_KEY_ID,
          amount: total,
        });
      } catch {
        await release(hold.id);
        return error(502);
      }
    }
    if (action === "verify") {
      const p = proof.parse(body);
      const [o] = await db()`select gateway from press.orders where id=${p.id}`;
      if (
        !o?.gateway ||
        o.gateway !== p.razorpay_order_id ||
        !signed(
          o.gateway + "|" + p.razorpay_payment_id,
          p.razorpay_signature,
          env.RAZORPAY_KEY_SECRET,
        )
      )
        return error(401);
      const entity = await razor("payments/" + p.razorpay_payment_id);
      if (entity.id !== p.razorpay_payment_id || entity.order_id !== o.gateway)
        return error(409);
      if (entity.status !== "captured") return json({ pending: true }, 202);
      const action = await settle(entity);
      const [copy] =
        await db()`select n from press.copies where owner_id=${p.id} and expires is null`;
      return json({ action, n: copy?.n });
    }
    return error(404);
  } catch (e) {
    return error(
      e instanceof z.ZodError || e instanceof SyntaxError ? 400 : 503,
    );
  }
}
