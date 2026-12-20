# HEMA BOUTIQUE — Pre-Launch & Deployment Checklist

Use this checklist before and immediately after deploying to Netlify + GoDaddy in Phase 10.

---

## 1. Required Netlify Environment Variables

Set these in **Netlify → Site configuration → Environment variables**:

### Public Storefront Variables (`VITE_*`)
- `VITE_SITE_URL` — Optional override for the primary site URL. Leave it unset during DNS setup so the site can use the current host.
- `VITE_WHATSAPP_NUMBER` — Default fallback WhatsApp number (digits with country code, e.g., `919876543210`)
- `VITE_SANITY_PROJECT_ID` — Sanity project ID (e.g., `v948ma85`)
- `VITE_SANITY_DATASET` — `production`
- `VITE_SANITY_API_VERSION` — `2025-01-01`
- `VITE_GA4_MEASUREMENT_ID` — Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`)
- `VITE_GA4_DEBUG` — `false` in production

### Server-Only Variables (Netlify Functions ONLY — never prefix with `VITE_`)
- `SANITY_PROJECT_ID` — Same Sanity project ID (`v948ma85`)
- `SANITY_DATASET` — `production`
- `SANITY_WRITE_TOKEN` — Sanity **Editor** API token (created in `manage.sanity.io → API → Tokens`)
- `ADMIN_PASSWORD` — Strong, private passcode for `/admin` Owner Portal login
- `ADMIN_SESSION_SECRET` — Long random string (32+ characters) for HMAC session cookie signing

---

## 2. Sanity CORS Origins & Backup Studio Deployment

1. Open [manage.sanity.io](https://www.sanity.io/manage) → select project → **API → CORS origins**.
2. Add your live URLs (credentials NOT required for public read-only queries):
   - `https://<your-site-name>.netlify.app`
   - `https://hemaasboutique.com` and `https://www.hemaasboutique.com` use the public Netlify catalogue function. These origins only need adding if switching them to direct Sanity queries.
   - `http://localhost:5173` / `http://localhost:8888` (local development)
3. Deploy the standalone backup Sanity Studio:
   ```bash
   cd studio
   npm install
   npx sanity deploy
   ```
4. Confirm **Site Settings** singleton is published in Sanity (with real WhatsApp number, boutique address, hours, Instagram link, hero visual, and custom message templates).

---

## 3. Post-Deploy Smoke Tests

- **Storefront Load:** Visit `/`, `/designs`, `/designs/<slug>`, `/gallery`, `/about`, `/privacy`, and `/terms` on mobile (`360px`) and desktop. Confirm zero horizontal scrollbars and zero console errors.
- **Mobile Owner Portal (`/admin`):**
  - Open `/admin` on a phone and verify `noindex` header/meta tag.
  - Sign in with `ADMIN_PASSWORD`.
  - Upload a phone photo in **Add Design**, publish, confirm auto-generated `HB-XXX` ID, and verify it appears live on `/designs`.
  - Test editing and deleting a test design, plus saving **Shop Settings**.
- **SEO & Crawling:**
  - Open `/sitemap.xml` and verify HTTP `200`, valid XML containing static routes + published `/designs/:slug` URLs, and **no** `/admin` URL.
  - Open `/robots.txt` and verify `Disallow: /admin`.
  - Verify `/og-default.png` loads cleanly (`1200x630`) and test a shared link in WhatsApp / Meta Sharing Debugger.
- **WhatsApp CTAs:**
  - Tap WhatsApp buttons on Hero, Header, `DesignCard`, `DesignDetailPage` (desktop + mobile sticky bar), Custom Design banner, About, Footer, and Floating WhatsApp button. Verify each opens `https://wa.me/...` with properly formatted text and zero overlap between the mobile sticky bar and Floating WhatsApp pill.
- **GA4 Verification:**
  - Check GA4 Realtime / DebugView (when temporarily enabled) for `page_view`, `view_design`, and `whatsapp_click` events, and confirm `/admin` does **not** emit `page_view` events.
- **Lighthouse Audit:**
  - Run Chrome DevTools Lighthouse on Mobile & Desktop targeting **90+** across Performance, Accessibility, Best Practices, and SEO.
