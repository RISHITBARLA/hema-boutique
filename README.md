# HEMA BOUTIQUE

Official website for **HEMA BOUTIQUE** — handcrafted traditional Maggam work, Aari embroidery, bridal blouse designs, and bespoke custom embroidery.

## Environment & SEO Notes

- Configure `VITE_SITE_URL` (e.g. `https://hemaboutique.in`) in `.env` / Netlify environment variables so canonical URLs, Open Graph metadata, and `/sitemap.xml` entries output your live domain.
- `public/robots.txt` references `Sitemap: /sitemap.xml` (dynamically served via `netlify/functions/sitemap.ts`). If Google Search Console requests an absolute sitemap URL for your custom domain, update `public/robots.txt` to `Sitemap: https://your-live-domain.com/sitemap.xml` once DNS is finalized.
- See [docs/analytics-setup.md](docs/analytics-setup.md) for Google Analytics 4 setup and [studio/README.md](studio/README.md) for Sanity Studio configuration.
