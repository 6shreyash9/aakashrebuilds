# The Unsaid

Local review build for Aakash Dilliwar. The public launch remains blocked. The original spine is still in use. The homepage now presents the full scroll film.

## Review

- [Interactive film](http://localhost:3000/) — scrub with the wheel or touch. The diamond rail jumps to a scene. Drag the closed book at the offer, select a cover view, or tap to zoom.
- [Standalone store](http://localhost:3000/?static=1) — reader-friendly fallback and checkout.
- [Page-turn prototype](http://localhost:3000/prototype) — scroll down and back up. This route returns to the static version with reduced motion or missing WebGL 2.
- [Orders](http://localhost:3000/orders) — HTTP Basic username `admin` and the locally generated `ADMIN_PASSWORD` in `.env.local`. Use HTTPS outside localhost.
- `review/film`, `review/store` and `review/prototype` contain all Playwright frames and contact sheets. `review/turn-1440.mp4` and `review/turn-390.mp4` show the prototype. `review/sold-out` uses an isolated test database.

## Local setup

Run `npm ci` for a fresh checkout. On this Windows machine, `powershell -ExecutionPolicy Bypass -File scripts/local.ps1` starts the isolated PostgreSQL 18 cluster in `tmp/pg` on the loopback interface, port 55439. Keep this folder and its credentials private. Do not delete it if it contains orders you need. Use `npm run db` to apply the idempotent SQL migration and `npm run dev -- -H 127.0.0.1` to start Next. Open the localhost URL so the Origin matches `SITE_URL`. No secret is needed for the counter beyond the working database connection.

For Supabase, set `DATABASE_URL` to a private server connection with TLS and run the migration against a dedicated project. Keep the `press` schema out of the Data API. The client never connects to Postgres directly. Separate test and live databases. Never transfer test orders into live inventory.

## Checkout configuration

- Keep `BOOK_PRICE_PAISE=99900`. Set `SHIPPING_PAISE=0` for included shipping or enter the additional fee in paise after the author confirms it. Blank disables payments.
- Copy missing settings from `.env.example` into the server environment. Keep keys out of source control. Use test credentials first, a verified sender in `MAIL_FROM`, and the exact HTTPS origin without a trailing slash for `SITE_URL`. Use a reachable test host for the email cover image and webhook.
- Subscribe to `payment.captured` at `/api/webhook` using a dedicated webhook secret. Enable automatic capture. The [checkout signature](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) uses the stored order ID. [Webhook validation](https://razorpay.com/docs/webhooks/validate-test/) uses the raw body. Both paths converge on the same transaction.
- The top bar counts unclaimed copies outside active holds. Claims reserve the lowest free number for 10 minutes. A temporary zero blocks new orders. Permanent lock and waitlist require 100 paid allocations. An expired hold can keep its number if still available. Otherwise the next free number is issued or a refund requested.
- `press.captures` is also the delivery queue. A unique payment ID and a unique confirmation per order protect fulfilment. Failed requests release their lease. Vercel calls `GET /api/retry` with a bearer `CRON_SECRET` once daily during the 00:00?00:59 UTC window on the Hobby plan. Failed queued operations may therefore wait until the next daily run for a scheduled retry. Monitor unresolved rows with `delivered_at is null`, reconcile provider receipts and check refund completion in Razorpay. A refund request accepted by Razorpay is not proof of bank settlement.
- Enter seller/contact details, dispatch terms and cancellation/refund terms. Review all five policy drafts, including retention and carrier arrangements, before publication.

## Verification

With the local database running, `npm test` creates and drops a separate local test database. External APIs are mocked. For Playwright, install the matching browser with `npx playwright install chromium --only-shell`. Run `npm run build` followed by `node --env-file=.env.local tests/states.mjs`. This uses a temporary database and port 3011. With the local storefront running on port 3000, run `npm run shots`, `npm run shots -- prototype`, `node tests/film.mjs`, `node tests/interaction.mjs`, `node tests/resume.mjs` and `node tests/review.mjs`. `node tests/motion.mjs` requires FFmpeg.

Before live payments, complete a Razorpay test checkout, verify the captured webhook and a retry, check the actual confirmation email, test a cancellation and late refund, and check the admin export. Verify the corrected physical spine, replace its source, update the single millimetre setting in `lib/book.ts` and run `npm run art`. Keep `LAUNCH_APPROVED=false` until explicitly cleared to publish.

# aakashrebuilds
