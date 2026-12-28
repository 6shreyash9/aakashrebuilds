import { equal } from "@/lib/gateway";
import { db, limit } from "@/lib/store";
export const dynamic = "force-dynamic";
const headers = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex",
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
};
async function auth(req: Request) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || pw.length < 16) return new Response(null, { status: 503 });
  if (
    equal(
      req.headers.get("authorization") || "",
      "Basic " + Buffer.from("admin:" + pw).toString("base64"),
    )
  )
    return;
  if (
    !(await limit(
      "admin:" + (req.headers.get("x-vercel-forwarded-for") || "local"),
      30,
    ))
  )
    return new Response(null, { status: 429 });
  return new Response(null, {
    status: 401,
    headers: {
      ...headers,
      "WWW-Authenticate": 'Basic realm="The Unsaid", charset="UTF-8"',
    },
  });
}
function html(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
function csv(value: string) {
  return (
    '"' +
    (/^[\s]*[=+@\-]/.test(value) ? "'" : "") +
    value.replaceAll('"', '""') +
    '"'
  );
}
export async function GET(req: Request) {
  const denied = await auth(req);
  if (denied) return denied;
  const orders =
    await db()`select o.id,n,buyer,dispatched_at from press.orders o join press.copies c on o.id=c.owner_id where expires is null order by n`;
  const columns = [
    "Copy",
    "Signature name",
    "Address",
    "State",
    "PIN",
    "Phone",
    "Email",
    "Dispatched",
  ];
  const rows = orders.map(({ n, buyer: b, dispatched_at: d }) => [
    String(n).padStart(3, "0"),
    b.name,
    b.address,
    b.state,
    b.pin,
    b.phone,
    b.email,
    d?.toISOString() ?? "",
  ]);
  if (new URL(req.url).searchParams.has("csv"))
    return new Response(
      [columns, ...rows].map((r) => r.map(csv).join(",")).join("\r\n"),
      {
        headers: {
          ...headers,
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": 'attachment; filename="unsaid.csv"',
        },
      },
    );
  return new Response(
    `<!doctype html><meta charset=utf-8><title>The Unsaid · Orders</title><style>body{background:#0d0d0d;color:#f3ece0;padding:3vw;font:16px Georgia}td,th{text-align:left;padding:12px;border-bottom:1px solid #992322;white-space:pre-line}a,button{color:white;background:#992322;border:none;padding:10px;cursor:pointer}table{margin-top:30px}</style><h1>The Unsaid · ${rows.length} / 100</h1><a href="?csv">Export CSV</a><table><tr>${columns.map((c) => "<th>" + c + "</th>").join("")}</tr>${rows.map((row, i) => "<tr>" + row.map((x) => "<td>" + html(x) + "</td>").join("") + (row[7] ? "" : `<td><form method="post"><button name="id" value="${orders[i].id}">Mark dispatched</button></form></td>`) + "</tr>").join("")}</table>`,
    { headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } },
  );
}
export async function POST(req: Request) {
  const denied = await auth(req);
  if (denied) return denied;
  if (req.headers.get("origin") !== new URL(process.env.SITE_URL!).origin)
    return new Response(null, { status: 403 });
  const id = String((await req.formData()).get("id"));
  await db()`update press.orders set dispatched_at=now() where id=${id} and dispatched_at is null and exists(select 1 from press.copies where owner_id=${id} and expires is null)`;
  return Response.redirect(new URL("/orders", process.env.SITE_URL), 303);
}
