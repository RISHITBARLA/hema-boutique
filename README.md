# HEMA BOUTIQUE

Official website for **HEMA BOUTIQUE** — handcrafted traditional Maggam work, Aari embroidery, bridal blouse designs, and bespoke custom embroidery.

## Features

- **Editorial Storefront:** Curated collection with interactive category tabs, 4:5 detail galleries with lightbox zoom, URL-synced catalogue filters & sorting (`/designs`), lookbook gallery (`/gallery`), and brand story/FAQ (`/about`).
- **WhatsApp-First Ordering:** Every design card and detail page routes directly to WhatsApp with a pre-filled message and unique Design ID (`HB-xxx`), plus one-tap Design ID copy.
- **Owner Portal (`/admin`):** Password-protected dashboard to add, edit, reorder, and delete designs (with client-side image compression) and update shop-wide settings (WhatsApp number, announcement bar, contact info).

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the storefront locally:
   ```bash
   npm run dev
   ```
3. To test `/admin` and Netlify Functions locally, copy `.env.example` to `.env`, set `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, and Sanity credentials, then run:
   ```bash
   npx netlify-cli dev
   ```

## Environment & SEO Notes

- Netlify supplies the primary URL at build time. Rebuild after connecting `hemaasboutique.com` so social previews use the new address. Use `VITE_SITE_URL` in Netlify only if an explicit canonical URL override is needed.
- `public/robots.txt` references `Sitemap: /sitemap.xml` (dynamically served via `netlify/functions/sitemap.ts`). If Google Search Console requests an absolute sitemap URL for your custom domain, update `public/robots.txt` to `Sitemap: https://your-live-domain.com/sitemap.xml` once DNS is finalized.
- See [docs/analytics-setup.md](docs/analytics-setup.md) for Google Analytics 4 setup and [studio/README.md](studio/README.md) for Sanity Studio configuration.
