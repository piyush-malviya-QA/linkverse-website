# GeassForge website

This is the code for [geassforge.com](https://geassforge.com). One site holds the GeassForge home page, the LinkVerse pages and the Paisa pages. It also runs the LinkVerse web library, login and billing

## What is on the site

| Path                                                                     | What it is                                                    |
| ------------------------------------------------------------------------ | ------------------------------------------------------------- |
| `/`                                                                      | GeassForge home page                                          |
| `/contact`                                                               | Contact form                                                  |
| `/linkverse`                                                             | LinkVerse home, features, how it works, pricing and security  |
| `/linkverse/login` and `/linkverse/signup`                               | Login and signup. The app and extension use the same accounts |
| `/linkverse/dashboard`                                                   | Web library for Pro users                                     |
| `/linkverse/dashboard/subscriptions` and `/linkverse/dashboard/payments` | Plan and payment pages                                        |
| `/linkverse/dashboard/delete-account`                                    | Delete a LinkVerse account                                    |
| `/linkverse/checkout/[priceId]`                                          | Paddle checkout                                               |
| `/linkverse/api/webhook`                                                 | Gets payment updates from Paddle and saves them in Supabase   |
| `/linkverse/privacy`, `/linkverse/terms` and `/linkverse/refund`         | LinkVerse legal pages                                         |
| `/paisa`                                                                 | Paisa home, features, how it works, security and legal pages  |
| `/paisa/download`                                                        | Paisa APK download                                            |
| `/linkverse/early-access` and `/paisa/early-access`                      | Early access forms                                            |

## Tech stack

Next.js 15, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Supabase and Paddle Billing. The site runs on Vercel

It started from the [Paddle Next.js starter kit](https://github.com/PaddleHQ/paddle-nextjs-starter-kit)

## Run it on your computer

You need Node.js 20 or newer

```bash
git clone https://github.com/piyush-malviya-QA/linkverse-website.git
cd linkverse-website
npm ci
cp .env.local.example .env.local
npm run dev
```

Fill in `.env.local` and open http://localhost:3000

## Environment variables

| Variable                             | Secret  | What it is for                                            |
| ------------------------------------ | ------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`           | No      | Supabase project URL                                      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`      | No      | Supabase `anon` key                                       |
| `SUPABASE_SERVICE_ROLE_KEY`          | **Yes** | Lets the server save billing and form data                |
| `NEXT_PUBLIC_SITE_URL`               | No      | Site URL. Use `http://localhost:3000` on your computer    |
| `NEXT_PUBLIC_PADDLE_ENV`             | No      | `sandbox` or `production`                                 |
| `PADDLE_API_KEY`                     | **Yes** | Paddle API calls from the server                          |
| `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN`    | No      | Paddle checkout in the browser                            |
| `PADDLE_NOTIFICATION_WEBHOOK_SECRET` | **Yes** | Checks that a webhook really came from Paddle             |
| `PAISA_LATEST_JSON_URL`              | No      | Link to Paisa's `latest.json`. The download page needs it |

Never commit `.env.local`. Never add `NEXT_PUBLIC_` to the name of a secret because the browser can then read it

## Commands

| Command            | What it does                |
| ------------------ | --------------------------- |
| `npm run dev`      | Start the site locally      |
| `npm run build`    | Make a production build     |
| `npm run lint`     | Check the code              |
| `npm run prettier` | Fix the format of all files |

## Folders

| Path                  | What is inside                                  |
| --------------------- | ----------------------------------------------- |
| `src/app/(forge)/`    | GeassForge pages                                |
| `src/app/linkverse/`  | LinkVerse pages, login, billing and web library |
| `src/app/paisa/`      | Paisa pages                                     |
| `src/components/`     | Shared UI parts                                 |
| `src/constants/`      | Prices and links                                |
| `src/library/`        | Web library copied from the browser extension   |
| `supabase/migrations` | Tables for billing and forms                    |

## Things to know

1. Most of `src/library` is copied from [Linkverse-extension](https://github.com/piyush-malviya-QA/Linkverse-extension). Read [`src/library/VENDORED.md`](src/library/VENDORED.md) before you edit it. Run `scripts/vendor-library.sh` to update it
2. Prices are in `src/constants/pricing-tier.ts`. The Pro price ID there is from the Paddle sandbox. The monthly and yearly plans use the same ID, so change both before you take real payments
3. App store links are in `src/constants/links.ts`

## More docs

1. [Deployment](docs/DEPLOYMENT.md) covers Vercel, DNS, Supabase and Paddle
2. [LinkVerse features](docs/APP_FEATURES_AND_FLOWS.md) and [Paisa features](docs/PAISA_APP_FEATURES_AND_FLOWS.md) explain each app
3. [Marketing](MARKETING.md) has the LinkVerse message and plan
4. [Security](SECURITY.md) explains how to report a security problem

## License

This repo has an Apache 2.0 [license](LICENSE)
