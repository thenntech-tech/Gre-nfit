# Gre'nfit website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · shadcn/ui conventions · Lucide · Framer Motion.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Where the content lives

| File | What it holds |
|---|---|
| `content/site.ts` | Company name, contact details, navigation |
| `content/products.ts` | 3 product lines, 10 products, spec tables |
| `content/home.ts` | Hero slides, export markets, industries, process steps, reviews |
| `content/about.ts` | About page copy |

## Content source

Gre'nfit is a brand of Pangea International. Contact details, company figures,
certifications, export markets, client reviews, client logos and product photos
come from https://pangeainternationals.com/ and live in `content/site.ts` and
`content/home.ts`.

Before launch, set the production domain (`site.url` in `content/site.ts`, marked `TO CONFIRM`).

## Product photos

Individual products show technical drawings; product lines and the hero use photos. Put a photo in
`public/images/products/` and set `photo: "/images/products/<file>.jpg"` on the
product (or category) in `content/products.ts`.

## Logo

`public/images/grenfit-logo-original.jpeg` is the original artwork. `grenfit-wordmark.png`
and `grenfit-lockup.png` are transparent crops of it, made by `scripts/logo.mjs`.
