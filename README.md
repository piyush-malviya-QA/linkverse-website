# LinkVerse Website (geassforge.com)

Marketing site + billing/auth pages for LinkVerse, built on the
[PaddleHQ Next.js starter kit](https://github.com/PaddleHQ/paddle-nextjs-starter-kit)
(Next.js App Router · Supabase · Paddle Billing · Tailwind · shadcn/ui) and rebranded to LinkVerse.

## What's here

| Route | Purpose |
| --- | --- |
| `/` | Marketing landing page (hero, features, how-it-works, platforms, pricing, FAQ). |
| `/login`, `/signup` | Supabase email/password auth (same project as the app + extension). |
| `/reset-password` | Password-recovery form. Handles a recovery session, a `code` in the URL, or requesting a fresh reset email. |
| `/auth/callback` | Supabase email-confirmation / OAuth / recovery redirect. Routes `type=recovery` to `/reset-password`. |
| `/checkout/[priceId]` | Paddle Checkout for a given price. |
| `/checkout/success` | Post-checkout thank-you + deep link back to the app (`linkverse://checkout-complete`). |
| `/api/webhook` | Paddle webhook → writes `customers` + `subscriptions` to Supabase (fulfillment). |
| `/dashboard/*` | Subscription & payment management for signed-in users. |
| `/privacy`, `/terms`, `/refund` | Legal pages (required by Paddle as merchant of record). |

## Local development

```bash
npm install
cp .env.local.example .env.local   # then fill in the secrets (see below)
npm run dev                          # http://localhost:3000
npm run build                        # production build
```

## Environment variables

| Var | Where to get it | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API | `https://wiydzctrxqkwasmbouzt.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API | Public/anon key (safe in the browser) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API | **Secret.** Used by the webhook to write billing rows. |
| `NEXT_PUBLIC_SITE_URL` | — | `https://geassforge.com` (used for OAuth redirect) |
| `NEXT_PUBLIC_PADDLE_ENV` | — | `sandbox` or `production` |
| `PADDLE_API_KEY` | Paddle → Developer tools → Authentication | **Secret.** Server-side Paddle API calls. |
| `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` | Paddle → Developer tools → Authentication | Client token for Checkout. |
| `PADDLE_NOTIFICATION_WEBHOOK_SECRET` | Paddle → Developer tools → Notifications | **Secret.** Created when you add the webhook (below). |

The Supabase billing tables (`public.customers`, `public.subscriptions`) have already been
created in project `wiydzctrxqkwasmbouzt` with RLS + authenticated-read policies.

## Deployment (Vercel — Git / dashboard import)

This app lives in the `website/` subdirectory of the LinkVerse repo, which is **not yet a git
repository**. To deploy via Vercel's Git integration:

1. Put the code under version control and push it to GitHub/GitLab/Bitbucket — either:
   - init at the repo root and push the whole repo, or
   - init inside `website/` and push just this app.
2. In the **Vercel dashboard → Add New → Project**, import that repo.
3. **Framework Preset:** Next.js. **Root Directory:** `website` (skip this if you pushed only
   the `website/` folder as its own repo). Build command / output are auto-detected.
4. Add all environment variables from the table above (mark the three secrets as sensitive).
5. Deploy. Then complete the post-deploy configuration below.

(Prefer the CLI? `vercel login` then `vercel --cwd website` also works.)

### Post-deploy configuration (needs dashboard/DNS access)

1. **Vercel → Domains:** add `geassforge.com` and `www.geassforge.com`.
2. **Cloudflare DNS (geassforge.com):** add the records Vercel shows — typically
   `A @ 76.76.21.21` and `CNAME www → cname.vercel-dns.com`. Set proxy status to
   **DNS only (grey cloud)** for these records (or set Cloudflare SSL/TLS mode to **Full**)
   so Vercel's certificates don't loop.
3. **Supabase → Authentication → URL Configuration:**
   - Site URL: `https://geassforge.com`
   - Redirect URLs (allowlist): `https://geassforge.com/auth/callback`, `https://geassforge.com/reset-password`
   - Point the password-recovery email redirect at `/auth/callback` (it forwards `type=recovery` to `/reset-password`).
4. **Paddle → Developer tools → Notifications:** add a webhook to
   `https://geassforge.com/api/webhook`, copy the signing secret into
   `PADDLE_NOTIFICATION_WEBHOOK_SECRET` in Vercel, and redeploy. Add the deploy URL to
   Paddle's approved domains. Point both Hosted Checkout redirects at
   `https://geassforge.com/checkout/success`.

### App / extension follow-up (separate change, not in this repo)

Update the auth + checkout redirects in the mobile app and extension to the new domain:

- `Linkverse/app/auth.tsx` and `extension/src/popup/components/AuthScreen.tsx` — set
  `emailRedirectTo` to `https://geassforge.com/auth/callback`.
- `extension/src/shared/paddle.ts` — set the hosted-checkout redirect to
  `https://geassforge.com/checkout/success`.

## Turning on Pro

Pricing currently shows **Free** (live) and **Pro** (Coming soon). When Pro launches, set a
real price in Paddle and flip `comingSoon: false` for the Pro tier in
`src/constants/pricing-tier.ts` — the CTA becomes a live `/checkout/{priceId}` link.

## Marketing

See [`MARKETING.md`](./MARKETING.md) for positioning, target segments, messaging, and launch channels.
