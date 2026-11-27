# Configuration Architecture — Universal SEO Package

This directory contains the central configuration files for your website's SEO, structured data, canonical domains, redirects, and staging defense.

---

## 📄 File 1: `seo-site-config.json` (Mandatory)

This is the single source of truth for the entire project. All metadata generators, JSON-LD schemas (`Organization`, `WebSite`, `LocalBusiness`), sitemaps, robots, and canonical links read directly from here.

### Sample Configuration
```json
{
  "site": {
    "name": "Acme Digital",
    "legalName": "Acme Digital Solutions Inc.",
    "productionDomain": "www.acmedigital.com",
    "apexDomain": "acmedigital.com",
    "protocol": "https://",
    "description": "Enterprise web development, custom software engineering, and digital growth platforms.",
    "foundingYear": "2010",
    "defaultLocale": "en-US",
    "themeColor": "#0f172a"
  },
  "contact": {
    "email": "hello@acmedigital.com",
    "phone": "+1-800-555-0199",
    "streetAddress": "100 Innovation Way, Suite 400",
    "city": "Austin",
    "region": "TX",
    "postalCode": "78701",
    "country": "US",
    "languages": ["English"]
  },
  "social": {
    "twitterHandle": "@acmedigital",
    "linkedin": "https://www.linkedin.com/company/acme-digital",
    "github": "https://github.com/acmedigital",
    "youtube": "https://www.youtube.com/@acmedigital"
  },
  "stagingDomains": [
    "staging.acmedigital.com",
    "dev.acmedigital.com",
    "preview.acmedigital.com"
  ]
}
```

### Field Definitions:
- `productionDomain`: The primary canonical hostname where search engines index your site (e.g. `www.acmedigital.com`).
- `apexDomain`: The root bare domain (e.g. `acmedigital.com`). The middleware automatically redirects this domain to `productionDomain` using a permanent **HTTP 308** redirect.
- `stagingDomains`: Any testing or preview domains (e.g. `dev.domain.com`, `*.vercel.app`). The middleware automatically applies `X-Robots-Tag: noindex, nofollow` to these domains to protect against accidental indexing.
- `contact` & `social`: Automatically injected into Google's `Organization` JSON-LD schema.

---

## 🔄 File 2: `seo-redirects.json` (Optional for New Websites)

### What is it for?
This file defines **1-Hop Permanent HTTP 308/301 Redirects**.
Use this file when:
- Migrating an existing website from WordPress, Webflow, or PHP to Next.js.
- Renaming an existing URL (e.g. `/about-us` $\to$ `/about`, or `/our-services` $\to$ `/services`).
- Preserving existing backlink equity and Google rankings from old URLs.

### Do brand-new websites need this?
> [!NOTE]
> **NO.** If you are building a brand-new website from scratch without existing URLs, keep this file as an empty JSON object:
> ```json
> {}
> ```
> The middleware will automatically skip redirect evaluations with zero performance impact.

### Sample Configuration (Website Migration Example):
```json
{
  "/about": "/know-us",
  "/about-us": "/know-us",
  "/company": "/know-us",
  "/services": "/what-we-offer",
  "/our-services": "/what-we-offer",
  "/portfolio": "/view-our-work",
  "/case-studies": "/view-our-work",
  "/contact": "/contact-us",
  "/reach-us": "/contact-us",
  "/web-design": "/what-we-offer/web-development",
  "/web-development": "/what-we-offer/web-development",
  "/mobile-apps": "/what-we-offer/mobile-development"
}
```

---

## 🗑️ File 3: `seo-retired.json` (Optional for New Websites)

### What is it for?
This file defines paths that return **HTTP 410 Gone**.

### Why use HTTP 410 Gone instead of 404 Not Found?
- **HTTP 404 (Not Found):** Google treats this as a possible temporary error and may re-crawl the dead URL for months.
- **HTTP 410 (Gone):** Tells Googlebot: *"This page was deliberately deleted and will NEVER return."* Google removes the URL from search engine indexes immediately.

### When to use:
- You shut down an old blog, old discontinued products, outdated promotions, or legacy portals.
- The content has no logical replacement or equivalent page on the new website.

### Do brand-new websites need this?
> [!NOTE]
> **NO.** If you are building a new site with no old deleted pages, keep this file as an empty JSON array:
> ```json
> []
> ```
> The middleware will cleanly skip 410 checks.

### Sample Configuration (Legacy Cleanup Example):
```json
[
  "/blog",
  "/blog/",
  "/old-promotions",
  "/legacy-portal",
  "/archive"
]
```
