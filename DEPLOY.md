# MY WAY — Deployment runbook

MY WAY is a Next.js 16 App Router app that uses **server features** (an API route
`/api/assistant`, `ImageResponse` icon routes, `cacheComponents`/PPR). It therefore
**cannot** be a static export and needs a Node/server host.

- **Recommended free host: Vercel** — native, zero-config for Next.js, free "Hobby"
  tier, automatic HTTPS, stable production URL `https://<project>.vercel.app`.
- Cloudflare Pages is possible only via an adapter (`@cloudflare/next-on-pages`),
  which adds complexity and may not fully support `cacheComponents`/PPR. Prefer Vercel.

The app currently needs **no environment variables / no secrets** to run
(`/api/assistant` uses only a local stub; `ANTHROPIC_API_KEY` is referenced only in a
comment for the future S2 backend). So a first deploy is safe with nothing secret.

## Option A — Vercel CLI (fastest, no GitHub needed)

Run these **yourself** in this folder (they require an interactive browser login that
an assistant cannot perform):

```sh
npm i -g vercel          # once
cd "C:/Users/Windows 10/projet"
vercel login             # opens the browser; sign in (GitHub/email)
vercel                   # first run: link/create project → creates a Preview
vercel --prod            # promote to the STABLE production URL
```

The production URL printed by `vercel --prod` is permanent (e.g.
`https://my-way.vercel.app`) and served over HTTPS. To get a specific name, set the
project name during `vercel` linking or rename it in the Vercel dashboard.

## Option B — Vercel via GitHub (auto-deploy on push)

```sh
cd "C:/Users/Windows 10/projet"
git init && git add -A && git commit -m "MY WAY"
# create an EMPTY GitHub repo, then:
git remote add origin https://github.com/<you>/my-way.git
git push -u origin main
```

Then in the Vercel dashboard → New Project → Import that repo → Deploy. Every push to
`main` redeploys automatically.

## Build settings (both options)

- Framework preset: **Next.js** (auto-detected).
- Build command: `next build` (default). Output: `.next` (default). Install: `npm install`.
- Node: 20+ (Vercel default is fine).

## After deploy — verify

1. Open the production URL on **another device / phone** (off your local network).
2. Confirm HTTPS (padlock).
3. Install as a PWA:
   - **Android/Chrome**: menu → *Install app* / *Add to Home screen* → MY WAY icon appears, opens standalone.
   - **iOS/Safari**: Share → *Add to Home Screen* → MY WAY icon, opens standalone.
   - **Windows/Chrome/Edge**: install icon in the address bar.
4. Offline: load once online, enable airplane mode, reopen from the home-screen icon →
   the app shell loads (your IndexedDB data is local to that device).
5. Updates: after a new `vercel --prod`, reopening the installed app picks up the new
   version automatically (the service worker self-updates and reloads once).

## Data, privacy & cross-device sync — important

Today MY WAY is **local-first**: all data lives in each device's **IndexedDB**. Nothing
is stored on a server, so:

- Opening the URL on a new device shows the app with **empty local data** — your data
  is never exposed by the URL because there is no server copy to expose.
- **Data does NOT sync between devices yet.** Each device keeps its own data.

To get **cross-device sync + a private single-user login (Supabase + RLS)** — the
deferred "S2" phase — a backend must be added. That requires **your** Supabase project
and keys and is new work; see the task notes. Until then, you can move data between
devices manually with the German module's export/import backup (and the same pattern
can be extended to other modules on request).
