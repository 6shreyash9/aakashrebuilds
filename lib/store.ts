import postgres from "postgres";
import { z } from "zod";
import { createHash } from "node:crypto";
const globalDB = globalThis as typeof globalThis & {
  press?: ReturnType<typeof postgres>;
};
export function db() {
  if (!process.env.DATABASE_URL) throw Error("Database not configured");
  return (globalDB.press ??= postgres(process.env.DATABASE_URL, {
    prepare: false,
    max: 6,
    idle_timeout: 20,
    connect_timeout: 5,
  }));
}
const field = (n: number) =>
  z
    .string()
    .trim()
    .min(2)
    .max(n)
    .regex(/^[^\x00-\x1f]+$/u);
export const buyer = z.object({
  name: field(90),
  email: z.email().max(254).toLowerCase(),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+91)?[6-9]\d{9}$/),
  address: z.string().trim().min(8).max(400),
  state: field(55),
  pin: z.string().regex(/^[1-9]\d{5}$/),
});
export type Buyer = z.infer<typeof buyer>;
export function price() {
  const env = process.env;
  const amount = Number(env.BOOK_PRICE_PAISE || "99900");
  const shipping = env.SHIPPING_PAISE?.trim()
    ? Number(env.SHIPPING_PAISE)
    : null;
  if (
    !Number.isSafeInteger(amount) ||
    amount < 100 ||
    (shipping !== null && (!Number.isSafeInteger(shipping) || shipping < 0))
  )
    throw Error("Check pricing");
  const test = env.RAZORPAY_KEY_ID?.startsWith("rzp_test_");
  const live =
    env.RAZORPAY_KEY_ID?.startsWith("rzp_live_") &&
    env.LAUNCH_APPROVED === "true" &&
    env.CONTACT_EMAIL &&
    env.REFUND_TERMS &&
    env.SHIPPING_TERMS &&
    env.SELLER_NAME &&
    env.SITE_URL?.startsWith("https://") &&
    (env.ADMIN_PASSWORD?.length ?? 0) >= 16 &&
    env.CRON_SECRET;
  return {
    amount,
    shipping,
    ready: !!(
      shipping !== null &&
      (test || live) &&
      env.RAZORPAY_KEY_SECRET &&
      env.RAZORPAY_WEBHOOK_SECRET &&
      env.RESEND_API_KEY &&
      env.MAIL_FROM &&
      env.SITE_URL
    ),
  };
}
export async function inventory() {
  const [row] =
    await db()`select count(*) filter(where free)::int as left, min(n) filter(where free) as next,count(*) filter(where sold)::int as sold from
 (select n,owner_id is null or expires<=now() as free,owner_id is not null and expires is null as sold from press.copies) c`;
  return {
    left: Number(row.left),
    next: row.next as number | null,
    sold: Number(row.sold),
  };
}
export async function limit(value: string, max: number) {
  const k = createHash("sha256").update(value).digest("hex");
  const [r] =
    await db()`insert into press.limits values(${k},1,now()+interval '10 minutes')
 on conflict(k) do update set hits=case when press.limits.until_at<=now() then 1 else press.limits.hits+1 end,
 until_at=case when press.limits.until_at<=now() then excluded.until_at else press.limits.until_at end returning hits`;
  return r.hits <= max;
}
// All allocation changes acquire the same transaction-level lock. No network I/O inside it.
export async function reserve(data: Buyer, amount: number) {
  return db().begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(20270101)`;
    const [copy] =
      await tx`select n from press.copies where owner_id is null or expires<=clock_timestamp() order by n limit 1 for update`;
    if (!copy) return null;
    const [order] =
      await tx`insert into press.orders(buyer,amount) values(${tx.json(data)},${amount}) returning id`;
    await tx`update press.copies set owner_id=${order.id}, expires=clock_timestamp()+interval '10 minutes' where n=${copy.n}`;
    return { id: order.id as string, n: copy.n as number };
  });
}
export async function release(id: string) {
  await db()`update press.copies set owner_id=null,expires=null where owner_id=${id} and expires is not null`;
}
export const payment = z.object({
  id: z.string().regex(/^pay_[A-Za-z0-9]+$/),
  order_id: z.string().regex(/^order_[A-Za-z0-9]+$/),
  status: z.literal("captured"),
  currency: z.literal("INR"),
  amount: z.number().int().positive(),
});
export async function capture(p: z.infer<typeof payment>) {
  return db().begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(20270101)`;
    const [o] =
      await tx`select id,amount from press.orders where gateway=${p.order_id}`;
    if (!o) return null;
    if (o.amount !== p.amount) throw Error("Payment amount mismatch");
    const [prior] =
      await tx`select action from press.captures where payment=${p.id}`;
    if (prior) return prior.action as string;
    const [owned] =
      await tx`select n,expires from press.copies where owner_id=${o.id} for update`;
    let n = owned?.n;
    if (!owned) {
      const [free] =
        await tx`select n from press.copies where owner_id is null or expires<=clock_timestamp() order by n limit 1 for update`;
      n = free?.n;
    }
    const action = n && (!owned || owned.expires !== null) ? "email" : "refund";
    if (action === "email")
      await tx`update press.copies set owner_id=${o.id},expires=null where n=${n}`;
    await tx`insert into press.captures(payment,order_id,action) values(${p.id},${o.id},${action})`;
    return action;
  });
}
