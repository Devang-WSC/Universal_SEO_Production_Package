# Master Implementation Guide — Universal SEO & GEO Package

This guide shows you how to integrate the **Universal SEO & GEO Production Package** into any Next.js (App Router) project in under 10 minutes.

---

## 1. Quick Setup (10 Minutes)

### Step 1: Copy Configuration Files
Copy the `config/` directory to your project root or `src/config/`:
- `config/seo-site-config.json` — Update brand name, domains, phone, address, social links.
- `config/seo-redirects.json` — Add 1-hop 308 permanent redirects for renamed URLs.
- `config/seo-retired.json` — Add permanently removed legacy URLs (returns 410 Gone).

### Step 2: Deploy Middleware (`src/proxy.ts` or `middleware.ts`)
Copy `src/proxy.ts` to `src/middleware.ts` (or import it from `middleware.ts`):
```ts
export { middleware, config } from './proxy'
```
**What it does automatically:**
- **Apex Canonicalization:** Permanently redirects `domain.com` -> `www.domain.com` (308).
- **Staging Defense:** Automatically detects non-production domains (`staging.*`, `dev.*`, `*.vercel.app`) and sets `X-Robots-Tag: noindex, nofollow` on every response.
- **1-Hop 308 Redirects:** Reads `seo-redirects.json` and performs instant 308 redirects while dropping obsolete tracking parameters.
- **HTTP 410 Gone:** Reads `seo-retired.json` to immediately inform Google that obsolete URLs are permanently deleted.

### Step 3: Add Dynamic Robots & Sitemap
Copy into your Next.js `src/app/` directory:
- `src/app/robots.ts` $\to$ automatically serves `/robots.txt`
  - Blocks crawlers on staging (`Disallow: /`)
  - Permits public crawlers on production with `Sitemap:` pointer
- `src/app/sitemap.ts` $\to$ automatically serves `/sitemap.xml`
  - Dynamically builds canonical sitemap with priority & change frequency

### Step 4: Drop in Schema & Metadata Helpers
Copy into `src/lib/`:
- `src/lib/seo-metadata.ts`
- `src/lib/seo-schema.ts`

In your `src/app/layout.tsx`:
```tsx
import { getOrganizationSchema, getWebSiteSchema } from '@/lib/seo-schema'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schemas = [getOrganizationSchema(), getWebSiteSchema()]

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

In any page (e.g. `src/app/what-we-offer/page.tsx`):
```tsx
import { createPageMetadata } from '@/lib/seo-metadata'

export const metadata = createPageMetadata({
  title: 'Enterprise Web & Mobile Engineering Services',
  description: 'Purpose-built web applications, iOS/Android mobile apps, and enterprise software systems.',
  path: '/what-we-offer'
})

export default function ServicesPage() {
  return (
    <main>
      <h1>Engineering Services & Solutions</h1>
      {/* Page content */}
    </main>
  )
}
```

### Step 5: Add AI / GEO Files (`public/llms.txt`)
Copy:
- `public/llms.txt` $\to$ `public/llms.txt`
- `public/llms-full.txt` $\to$ `public/llms-full.txt`

Update the Markdown text with your company summary and links. Search engines like ChatGPT Search, Claude, and Perplexity crawl these files to cite your website accurately.

---

## 2. Verification CLI Script
Run the zero-dependency verification audit on your local dev server or deployed URL:

```bash
# Verify local build
node tests/verify-seo-universal.mjs http://localhost:3000 --staging

# Verify production release
node tests/verify-seo-universal.mjs https://www.yourdomain.com --production
```

**The test script verifies:**
1. HTTP 200 on all canonical routes
2. Title present & length within 30–65 characters
3. Description present & length within 70–165 characters
4. Absolute canonical tag matching production domain
5. Exactly one rendered `<h1>` per page
6. Complete Open Graph tags (`og:title`, `og:description`, `og:url`, `og:image`)
7. Parseable JSON-LD Schema scripts
8. `noindex` headers on staging vs clean indexing on production
9. 308 redirects and 410 gone status codes
10. Valid `/sitemap.xml`, `/robots.txt`, and `/llms.txt`
