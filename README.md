# SS Engineers — Marketing Website

Modern marketing site for **SS Engineers** (planning, construction, turnkey delivery). Built with **Next.js** (App Router), **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Web3Forms** for enquiries.

## Prerequisites

- Node.js 20+
- npm

## Setup

```bash
cd ss-engineers-web
npm install
```

Copy environment variables:

```bash
copy .env.local.example .env.local
```

Add your [Web3Forms](https://web3forms.com) access key as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. Optionally set `NEXT_PUBLIC_SITE_URL` to your production domain (used for metadata and `sitemap.xml`).

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy

Recommended: **Vercel** — import the repo, set env vars, deploy.

- Ensure `NEXT_PUBLIC_SITE_URL` matches your production URL.
- Allow remote images: Unsplash URLs are already configured in `next.config.ts`.

## Brochure images

Company-profile PDF images are extracted into `public/images/brochure/` (named `page-{PDF-page}-img-{index}.{ext}`).

To re-extract after updating the source PDF, set `BROCHURE_PDF` (optional) and run:

```bash
python scripts/extract_brochure_images.py
```

Paths are mapped in [`lib/projects.ts`](lib/projects.ts) (`imageSrc` / `gallerySrcs`).

## Content updates

### Projects

Edit [`lib/projects.ts`](lib/projects.ts):

- Add or adjust entries (`slug`, `client`, `scope`, `sectors`, `featured`, etc.).
- Point `imageSrc` and optional `gallerySrcs` at files under `public/images/brochure/` or `public/images/projects/<slug>/`.

### Services

Edit [`lib/services.ts`](lib/services.ts).

### Testimonials

Edit [`lib/testimonials.ts`](lib/testimonials.ts).

### Contact / address / phones

Edit [`lib/siteConfig.ts`](lib/siteConfig.ts).

## licence

© SS Engineers. All rights reserved.
