# USA Patriot Project

Official marketing site for **The USA Patriot Project** — intended for
[theusapatriotproject.net](https://theusapatriotproject.net).

Single-page site featuring:

1. Full-bleed header art (`public/images/header.jpg`)
2. Recent X updates for [@USAPatriotProjt](https://x.com/USAPatriotProjt) (native feed; see note below)
3. COMPART network embed for `the-usa-patriot-project`

## Stack

- Next.js (App Router) + Tailwind CSS
- Static + embeds (no database in v1)

## X updates feed

X’s official `widgets.js` **profile timeline embed is unreliable**: syndication for
`@USAPatriotProjt` returns an empty body, so visitors see a blank “Live Updates”
panel. This site therefore renders a **native post list** from
`src/data/x-updates.json`, with strong CTAs to the live profile on X.

Optional live refresh (no widget dependency): set `X_BEARER_TOKEN` (or
`TWITTER_BEARER_TOKEN`) in Vercel to an X API app bearer token. When present,
the Updates section fetches the latest original posts from the X API and falls
back to the snapshot if the request fails.

## Local development

```bash
npm install
npm run dev
```

## Deploy on Vercel (dashboard)

1. Import `jacobgriscom-nabadi/usa-patriot-project` in the [Vercel dashboard](https://vercel.com/new)
2. Framework preset: **Next.js** (default). No env vars required for v1 (optional: `X_BEARER_TOKEN`).
3. Deploy production.
4. **Domains** → add `theusapatriotproject.net` (and `www` if desired).
5. At your DNS host, apply the records Vercel shows (nameservers **or** `A`/`CNAME`).

### CLI alternative (if already logged in)

```bash
vercel link --yes
vercel --prod
```

## Domain notes

Do not purchase the domain from this repo flow unless requested. Connect the
existing (or separately purchased) `theusapatriotproject.net` in Vercel →
Project → Settings → Domains.
