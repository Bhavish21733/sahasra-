# Sahasra Multi Speciality Dental Clinic Website

Production-ready, responsive, local-SEO-focused website built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Lucide React** for **Sahasra Multi Speciality Dental Clinic** in Siriyalapeta, Vizianagaram, Andhra Pradesh, India.

## Data Integrity & Healthcare Trust Design

This project strictly publishes **only verified business information** supplied for Sahasra Multi Speciality Dental Clinic. Unverified fields (dentist names/credentials, opening hours, WhatsApp support, verified clinic photography, testimonials, awards, equipment claims, and confirmed treatment lists) are centralized as typed, gated fields in `src/data/` and stay hidden or clearly framed until confirmed by the clinic owner.

## Pages Built

| Route | Purpose |
| --- | --- |
| `/` | Homepage (hero, verified clinic strip, about, services preview, why choose us, 5-step care journey, conditional gallery/team/testimonials, FAQs, 3 latest blog articles, final CTA) |
| `/about` | About Us (clinic introduction, care philosophy, conditional verified team/facilities/gallery, contact summary) |
| `/services` | Services overview across 5 categories & 12 enquiry topics (structured for future `/services/[slug]` landing pages) |
| `/blog` | Dental Education Blog index (3 original guides) |
| `/blog/[slug]` | Full educational articles with TOC-friendly H2/H3 structure, disclaimers, FAQs, Article JSON-LD, and internal links |
| `/gallery` | Authentic clinic photography gallery with 6 category filters and accessible keyboard lightbox |
| `/contact` | Contact details, directions, embedded Google Map, and Netlify-ready appointment enquiry form |
| `/privacy-policy` | Basic privacy notice covering the appointment enquiry form |
| `/sitemap.xml` | Dynamic XML sitemap (via `src/app/sitemap.ts`) |
| `/robots.txt` | Crawler directives (via `src/app/robots.ts`) |

## Local Development

```bash
npm install
npm run dev
```

Verification scripts:

```bash
npm run typecheck
npm run lint
npm run build
```

## Updating Clinic Information Before Final Launch

All business data lives in `src/data/`:

1. **Opening hours, email, WhatsApp, social links, dentists, facilities, testimonials:** `src/data/clinic.ts`
   - Set `openingHoursConfirmed: true` and populate `openingHours` once verified (automatically updates UI and `Dentist` JSON-LD).
   - Set `contact.whatsappEnabled: true` and `contact.whatsappNumber: "917396667914"` (or via Netlify env vars) **only after confirming WhatsApp support**.
   - Populate `dentists` (with `verified: true`) and `testimonials` (with `authorizedAndVerified: true`) to automatically reveal those sections on Home & About.
2. **Confirming offered treatments:** `src/data/services.ts`
   - Set `confirmedByClinic: true` for every treatment the clinic actually offers.
   - Change `CLINIC.servicesDisplayMode` in `src/data/clinic.ts` from `"enquiry_catalog"` to `"confirmed_only"` to hide unconfirmed items.
3. **Publishing genuine clinic photos:** `src/data/gallery.ts`
   - Place optimized clinic photos under `public/images/gallery/` and add entries with `isGenuineClinicPhoto: true`.
   - The `/gallery` grid + lightbox and Homepage/About preview sections activate automatically.
4. **Clinical review of blog articles:** `src/data/blogs.ts`
   - Have a qualified dental professional review each article (and confirm Root Canal Treatment is offered before publishing Article 3).
   - Populate `authorName`, `clinicalReviewer`, `clinicalReviewerCredentials`, and set `clinicallyReviewed: true`.

## Netlify Deployment Instructions

This repo uses `netlify.toml` configured for Netlify's modern Next.js (OpenNext) runtime—no static export or legacy plugin pin is needed.

1. Push this project to a Git repository (GitHub / GitLab / Bitbucket) or deploy with Netlify CLI (`npx netlify-cli deploy --prod`).
2. In Netlify, create a new site from the repository:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Node version:** `20` (pinned in `netlify.toml`)
3. Add Environment Variables under **Site configuration → Environment variables**:
   - `NEXT_PUBLIC_SITE_URL` — your live production URL (no trailing slash, e.g., `https://your-custom-domain.com`) so canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` resolve to the live domain.
   - Optional: `NEXT_PUBLIC_WHATSAPP_ENABLED=true` and `NEXT_PUBLIC_WHATSAPP_NUMBER=917396667914` once confirmed.
   - Optional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` for Search Console meta verification.
4. **Enable Netlify Form Detection:**
   - Under **Site configuration → Forms → Form detection**, ensure form detection is enabled.
   - `public/__forms.html` registers the `appointment-enquiry` form at deploy time, and `src/components/forms/AppointmentForm.tsx` submits to `/__forms.html` via `application/x-www-form-urlencoded` with honeypot spam protection (`bot-field`).
   - Test a real submission after deployment and configure email/notification alerts inside Netlify Forms.
5. **Post-deploy verification checklist:**
   - Verify HTTPS certificate and custom domain redirect (`www` ↔ apex).
   - Check `/sitemap.xml` and `/robots.txt` return HTTP 200.
   - Verify Google Rich Results Test on `/`, `/services`, and `/blog/[slug]`.
   - Submit the sitemap inside Google Search Console.
   - Run PageSpeed Insights on mobile and desktop.
   - Test click-to-call, directions, mobile sticky CTA, mobile menu, and enquiry form submission on a real phone.

## Technical SEO Summary

- Unique `<title>` (<60 chars) and meta descriptions (<160 chars) on every route (`src/data/seo.ts`).
- Semantic HTML landmarks, single `<h1>` per page, accessible skip link, focus states, and ARIA attributes.
- Canonical URLs, Open Graph (`opengraph-image.tsx`), Twitter cards, `BreadcrumbList`, `Dentist`, `WebSite`, `Article`, and `FAQPage` JSON-LD (zero fabricated ratings/reviews/hours).
- Dynamic `sitemap.xml`, `robots.txt`, custom 404 (`noindex`), and clean redirects for common alternate paths in `next.config.ts`.
- WebP image optimization, AVIF/WebP delivery via `next/image`, eager loading on LCP hero image, lazy loading below the fold.
