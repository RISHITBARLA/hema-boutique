# HEMA BOUTIQUE — Sanity Studio

Standalone Sanity Studio workspace for managing **HEMA BOUTIQUE** Signature Designs, Categories, Customer Testimonials, and Site Settings (WhatsApp number, message templates, hero banner, contact details, and promotional Reels).

## Schemas Included (4 Total)
- `design` — Maggam/Aari designs with unique validated `designId`, multi-image hotspot galleries, pricing options (`fixed` / `starting` / `enquiry`), crafting time, and native Draft / Publish visibility.
- `category` — Active collection categories with ordering and cover images.
- `testimonial` — Customer reviews displayed on the Homepage.
- `siteSettings` — Locked Singleton document for brand & WhatsApp configuration, hero visuals, contact details, and up to 5 promotional Reels.

## Quick Setup (3 Steps)

1. **Create or link a free Sanity project & install Studio dependencies:**
   ```bash
   cd studio
   npm install
   npx sanity init --env
   ```
   Or copy `.env.example` to `.env` and fill in `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET=production`.

2. **Configure CORS origins in Sanity Manage (`manage.sanity.io`):**
   Add your local dev URL and live domain under **API → CORS origins** (credentials not required for public read-only frontend queries):
   - `http://localhost:5173`
   - `https://your-live-domain.com`

3. **Run locally or deploy your hosted Studio:**
   ```bash
   # Run Studio locally on http://localhost:3333
   npm run dev

   # Deploy hosted Studio to https://<your-studio>.sanity.studio
   npx sanity deploy
   ```
