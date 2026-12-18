# USA Patriot Project

Official marketing site for **The USA Patriot Project** — intended for
[theusapatriotproject.net](https://theusapatriotproject.net).

Single-page site featuring:

1. Full-bleed header art (`public/images/header.jpg`)
2. Live X timeline for [@USAPatriotProjt](https://x.com/USAPatriotProjt)
3. COMPART network embed for `the-usa-patriot-project`

## Stack

- Next.js (App Router) + Tailwind CSS
- Static + embeds (no database in v1)

## Local development

```bash
npm install
npm run dev
```

## Deploy on Vercel (dashboard)

1. Import `jacobgriscom-nabadi/usa-patriot-project` in the [Vercel dashboard](https://vercel.com/new)
2. Framework preset: **Next.js** (default). No env vars required for v1.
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
