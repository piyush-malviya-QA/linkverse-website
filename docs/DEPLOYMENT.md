# Deployment

> This guide was moved from the README. Vercel, DNS, Supabase and Paddle settings can change outside this repo, so check each dashboard before you follow a step.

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

## Post-deploy configuration (needs dashboard/DNS access)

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

## App / extension follow-up (separate change, not in this repo)

Update the auth + checkout redirects in the mobile app and extension to the new `/linkverse`
paths:

- `Linkverse/utils/websiteUrls.ts`, `Linkverse/utils/paddle.ts` — already updated to
  `/linkverse/auth/confirmed`, `/linkverse/reset-password`, `/linkverse/auth/handoff` (see that
  repo's `feat/sync-hardening`-adjacent change).
- `extension/src/popup/components/AuthScreen.tsx` and `extension/src/shared/paddle.ts` — set
  `emailRedirectTo` / checkout redirects to `https://geassforge.com/linkverse/auth/confirmed` and
  `https://geassforge.com/linkverse/checkout/success` respectively (not yet updated — separate repo).
