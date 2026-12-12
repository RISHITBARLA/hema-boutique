# HEMA BOUTIQUE — Google Analytics 4 (GA4) Setup Guide

HEMA BOUTIQUE uses Google Analytics 4 to measure visitor traffic, popular designs, and outbound WhatsApp enquiry clicks—while excluding `/admin` owner traffic and never misreporting clicks as confirmed orders.

## 1. Environment Variables

Add your GA4 Measurement ID to `.env` (locally) and in **Netlify → Site configuration → Environment variables**:

```env
VITE_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GA4_DEBUG=false
```

- When `VITE_GA4_MEASUREMENT_ID` is empty, `gtag.js` is not loaded at all (zero console errors or network requests).
- Set `VITE_GA4_DEBUG=true` only during local verification in GA4 DebugView.

## 2. Events Tracked Automatically

| Event Name | Trigger | Parameters Sent |
| :--- | :--- | :--- |
| `page_view` | Route & query changes inside React Router (excludes `/admin`) | `page_path`, `page_location`, `page_title` |
| `view_design` | Opening an individual design on `/designs/:slug` | `design_id`, `design_name`, `category_name` |
| `whatsapp_click` | Clicking any public WhatsApp CTA button | `click_type`, `design_id`*, `design_name`*, `category_name`*, `source_path` |

\*Included on design cards, detail order CTAs, and custom question buttons.

### `click_type` Values
- `design_order` — Card "Order on WhatsApp", Detail page desktop CTA, or Mobile Sticky Order Bar
- `design_question` — Detail page "Ask a Custom Question" CTA
- `custom_enquiry` — "Have Your Own Design?" banners, About story CTA, Final Enquiry banner, Empty catalogue fallback
- `floating_button` — Global bottom-right "Chat on WhatsApp" pill
- `header_cta` — Header top bar, mobile drawer, error fallback, 404, Privacy, and Terms CTAs
- `hero_cta` — Homepage Hero "Chat with Our Designers" CTA
- `about_cta` — About & Contact page WhatsApp CTA
- `footer_cta` — Footer "Direct WhatsApp Enquiry" link

## 3. Register Custom Dimensions in GA4 Admin

To view design codes, names, click sources, and categories inside GA4 Exploration and standard reports, register these **4 Event-Scoped Custom Dimensions**:

1. Open **Google Analytics → Admin → Data display → Custom definitions → Create custom dimension**.
2. Create each of the following (Scope: **Event**):

| Dimension Name | Event Parameter | Scope |
| :--- | :--- | :--- |
| `Design ID` | `design_id` | Event |
| `Design Name` | `design_name` | Event |
| `WhatsApp Click Type` | `click_type` | Event |
| `Category Name` | `category_name` | Event |

*(Note: Custom dimension data starts appearing in GA4 reports 24–48 hours after registration.)*

## 4. Verifying Live Events in GA4 DebugView

1. Temporarily set `VITE_GA4_DEBUG=true` in `.env` (or install the **Google Analytics Debugger** Chrome extension).
2. Start the site (`npm run dev`) and open **GA4 Admin → Data display → DebugView**.
3. Browse `/`, `/designs`, and `/designs/HB-001`, then click an **"Order on WhatsApp"** button.
4. Confirm `page_view`, `view_design`, and `whatsapp_click` appear in real time with `design_id`, `design_name`, `click_type`, and `category_name`.
5. Navigate to `/admin` and verify **zero** `page_view` events fire for `/admin`.
6. Reset `VITE_GA4_DEBUG=false` before production deployment.
