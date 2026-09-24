# Geassforge Website (geassforge.com)

Marketing site + billing/auth pages for LinkVerse, built on the
[PaddleHQ Next.js starter kit](https://github.com/PaddleHQ/paddle-nextjs-starter-kit)
(Next.js App Router · Supabase · Paddle Billing · Tailwind · shadcn/ui) and rebranded to LinkVerse.

## What's here

`geassforge.com` hosts multiple products side by side, each namespaced under its own path
prefix. LinkVerse lives under `/linkverse`; the domain root is the GeassForge studio page that links to each product.

| Route                                                         | Purpose                                                                                                                       |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                           | GeassForge studio landing page (animated hero, products, principles, process, contact). Own root layout in `src/app/(forge)`. |
| `/linkverse`                                                  | LinkVerse marketing landing page (hero, features, how-it-works, platforms, pricing, FAQ).                                     |
| `/linkverse/login`, `/linkverse/signup`                       | Supabase email/password auth (same project as the app + extension).                                                           |
| `/linkverse/reset-password`                                   | Password-recovery form. Handles a recovery session, a `code` in the URL, or requesting a fresh reset email.                   |
| `/linkverse/auth/callback`                                    | Supabase email-confirmation / OAuth / recovery redirect. Routes `type=recovery` to `/linkverse/reset-password`.               |
| `/linkverse/checkout/[priceId]`                               | Paddle Checkout for a given price.                                                                                            |
| `/linkverse/checkout/success`                                 | Post-checkout thank-you + deep link back to the app (`linkverse://checkout-complete`).                                        |
| `/linkverse/api/webhook`                                      | Paddle webhook → writes `customers` + `subscriptions` to Supabase (fulfillment).                                              |
| `/linkverse/dashboard/*`                                      | Subscription & payment management for signed-in users.                                                                        |
| `/linkverse/privacy`, `/linkverse/terms`, `/linkverse/refund` | Legal pages (required by Paddle as merchant of record).                                                                       |

## Local development

```bash
npm install
cp .env.local.example .env.local   # then fill in the secrets (see below)
npm run dev                          # http://localhost:3000
npm run build                        # production build
```

## Environment variables

| Var                                  | Where to get it                           | Notes                                                  |
| ------------------------------------ | ----------------------------------------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`           | Supabase → Project Settings → API         | `https://wiydzctrxqkwasmbouzt.supabase.co`             |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`      | Supabase → Project Settings → API         | Public/anon key (safe in the browser)                  |
| `SUPABASE_SERVICE_ROLE_KEY`          | Supabase → Project Settings → API         | **Secret.** Used by the webhook to write billing rows. |
| `NEXT_PUBLIC_SITE_URL`               | —                                         | `https://geassforge.com` (used for OAuth redirect)     |
| `NEXT_PUBLIC_PADDLE_ENV`             | —                                         | `sandbox` or `production`                              |
| `PADDLE_API_KEY`                     | Paddle → Developer tools → Authentication | **Secret.** Server-side Paddle API calls.              |
| `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`    | Paddle → Developer tools → Authentication | Client token for Checkout.                             |
| `PADDLE_NOTIFICATION_WEBHOOK_SECRET` | Paddle → Developer tools → Notifications  | **Secret.** Created when you add the webhook (below).  |

The Supabase billing tables (`public.customers`, `public.subscriptions`) have already been
created in project `wiydzctrxqkwasmbouzt` with RLS + authenticated-read policies.

## Deployment (Vercel)

- **Source:** [github.com/piyush-malviya-QA/linkverse-website](https://github.com/piyush-malviya-QA/linkverse-website) (private).
- **Vercel project:** `geassforge/linkverse-website`.
- **Live:** https://linkverse-website.vercel.app (production alias; also aliases to the
  `geassforge.com` domain once added — see below).

The public env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_PADDLE_ENV=sandbox`) are already set on Vercel for
Production and Development via `vercel env add`. Still to add (Paddle dashboard secrets, and
Preview-environment copies — Preview is branch-scoped and needs the GitHub repo connected
first, see below):

```bash
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add PADDLE_API_KEY production
vercel env add NEXT_PUBLIC_PADDLE_CLIENT_TOKEN production
vercel env add PADDLE_NOTIFICATION_WEBHOOK_SECRET production
```

Then redeploy: `vercel deploy --prod --yes` (or `vercel --cwd website` from the repo root).

**GitHub → Vercel auto-deploy is not connected yet** — `vercel link` failed to attach the repo
automatically ("Failed to connect ... to project"), so pushes to `main` won't currently trigger
a deploy. Connect it from **Vercel dashboard → Project → Settings → Git → Connect Git
Repository** and select `piyush-malviya-QA/linkverse-website`. Until then, deploy manually with
`vercel deploy --prod --yes`.

### Post-deploy configuration (needs dashboard/DNS access)

1. **Vercel → Domains:** add `geassforge.com` and `www.geassforge.com`.
2. **Cloudflare DNS (geassforge.com):** add the records Vercel shows — typically
   `A @ 76.76.21.21` and `CNAME www → cname.vercel-dns.com`. Set proxy status to
   **DNS only (grey cloud)** for these records (or set Cloudflare SSL/TLS mode to **Full**)
   so Vercel's certificates don't loop.
3. **Supabase → Authentication → URL Configuration:**
   - Site URL: `https://geassforge.com`
   - Redirect URLs (allowlist): `https://geassforge.com/linkverse/auth/callback`,
     `https://geassforge.com/linkverse/reset-password`, `https://geassforge.com/linkverse/auth/confirmed`
   - Point the password-recovery email redirect at `/linkverse/auth/callback` (it forwards
     `type=recovery` to `/linkverse/reset-password`).
4. **Paddle → Developer tools → Notifications:** add a webhook to
   `https://geassforge.com/linkverse/api/webhook`, copy the signing secret into
   `PADDLE_NOTIFICATION_WEBHOOK_SECRET` in Vercel, and redeploy. Add the deploy URL to
   Paddle's approved domains. Point both Hosted Checkout redirects at
   `https://geassforge.com/linkverse/checkout/success`.

> **Migrating an existing deployment:** if `/api/webhook` or `/auth/callback` were already
> configured at the old root paths in Paddle/Supabase, update them to the `/linkverse/*`
> paths above — the old routes no longer exist once this change ships.

### App / extension follow-up (separate change, not in this repo)

Update the auth + checkout redirects in the mobile app and extension to the new `/linkverse`
paths:

- `Linkverse/utils/websiteUrls.ts`, `Linkverse/utils/paddle.ts` — already updated to
  `/linkverse/auth/confirmed`, `/linkverse/reset-password`, `/linkverse/auth/handoff` (see that
  repo's `feat/sync-hardening`-adjacent change).
- `extension/src/popup/components/AuthScreen.tsx` and `extension/src/shared/paddle.ts` — set
  `emailRedirectTo` / checkout redirects to `https://geassforge.com/linkverse/auth/confirmed` and
  `https://geassforge.com/linkverse/checkout/success` respectively (not yet updated — separate repo).

## Turning on Pro

Pricing currently shows **Free** (live) and **Pro** (Coming soon). When Pro launches, set a
real price in Paddle and flip `comingSoon: false` for the Pro tier in
`src/constants/pricing-tier.ts` — the CTA becomes a live `/linkverse/checkout/{priceId}` link.

## Marketing

See [`MARKETING.md`](./MARKETING.md) for positioning, target segments, messaging, and launch channels.
