# AI Agent Implementation Protocol — Universal SEO & GEO

> **FOR AI AGENTS (Antigravity, Claude Code, Cursor, Windsurf, ChatGPT, GitHub Copilot):**  
> When instructed by the user to *"implement SEO using Universal_SEO_Production_Package"*, follow this mandatory, phased execution protocol step-by-step. Do not skip any phase.

---

## Phase 1: Project Discovery & Configuration Audit

1. **Detect Framework & Project Structure:**
   - Confirm project uses Next.js App Router (`src/app/` or `app/`).
   - Identify the primary production domain (check `.env`, `package.json`, or ask the user if unspecified).
2. **Determine Site Type (New Build vs. Legacy Migration):**
   - **Case A: Brand New Website / New SaaS:**
     - `config/seo-redirects.json` MUST be `{}` (empty object).
     - `config/seo-retired.json` MUST be `[]` (empty array).
     - Inform the user that legacy redirects are omitted because there is no prior URL history to preserve.
   - **Case B: Website Migration / Rebuild:**
     - Ask the user or inspect existing sitemaps / Google Search Console export.
     - Map historical paths $\to$ new canonical paths in `config/seo-redirects.json` using 1-hop 308 redirects.
     - List permanently deleted URLs in `config/seo-retired.json` (returns HTTP 410 Gone).
3. **Populate `config/seo-site-config.json`:**
   - Fill in actual brand name, legal company name, production domain, apex domain, email, phone, physical address, and social links.

---

## Phase 2: Deploy Core Infrastructure Files

Copy or link the package modules into the application repository:
1. `src/components/JsonLd.tsx` $\to$ `src/components/JsonLd.tsx` (Universal Server Component for schema scripts).
2. `src/lib/seo-metadata.ts` $\to$ `src/lib/seo-metadata.ts` (Page and root metadata generators).
3. `src/lib/seo-schema.ts` $\to$ `src/lib/seo-schema.ts` (Organization, WebSite, BreadcrumbList, Service, Article schemas).
4. `src/app/robots.ts` $\to$ `src/app/robots.ts` (Dynamic robots.txt with staging vs. production defense).
5. `src/app/sitemap.ts` $\to$ `src/app/sitemap.ts` (Dynamic XML sitemap listing all public canonical routes).
6. `src/proxy.ts` $\to$ `src/middleware.ts` (or export from existing middleware):
   - Enforces apex $\to$ www 308 redirect.
   - Injects `X-Robots-Tag: noindex, nofollow` on all staging/preview domains.
   - Executes 308 redirects and 410 gone responses if maps are populated.

---

## Phase 3: Root Layout & Global Metadata Setup

In `src/app/layout.tsx`:
1. Import `createRootLayoutMetadata` from `@/lib/seo-metadata` and export it:
   ```tsx
   export const metadata = createRootLayoutMetadata()
   ```
2. Import `getOrganizationSchema`, `getWebSiteSchema`, and `JsonLd`:
   ```tsx
   <head>
     <meta charSet="utf-8" />
     <meta name="viewport" content="width=device-width, initial-scale=1" />
     <JsonLd data={[getOrganizationSchema(), getWebSiteSchema()]} />
   </head>
   ```
3. Ensure semantic HTML structure: `<header>`, `<main id="main-content">`, `<footer>`, and a skip-to-content accessibility link.

---

## Phase 4: Route-by-Route On-Page Optimization

Inspect EVERY `page.tsx` file across the application:
1. **Strictly 1 `<h1>` per Page:**
   - Ensure the primary headline of the page is wrapped in exactly one `<h1>`.
   - Never use multiple `<h1>` elements on the same page.
   - Ensure subsequent section headings follow a clean order (`<h2>`, then `<h3>`).
2. **Export Explicit Page Metadata:**
   ```tsx
   export const metadata = createPageMetadata({
     title: 'Unique Page Title (45–65 characters)',
     description: 'Compelling, conversion-focused meta description (120–160 characters).',
     path: '/your-route-path'
   })
   ```
3. **Embed Contextual JSON-LD Schemas:**
   - **Inner / Subpages:** Add BreadcrumbList schema (`getBreadcrumbSchema([ ... ])`).
   - **Service Pages:** Add Service schema (`getServiceSchema({ ... })`).
   - **Blog / Case Studies:** Add Article schema (`getArticleSchema({ ... })`).
   - **FAQ Sections:** Add FAQPage schema (`getFAQSchema([ ... ])`).

---

## Phase 5: Generative Engine Optimization (GEO & AI Readiness)

1. Customize `public/llms.txt`:
   - Replace placeholder company name with actual brand name.
   - Write a high-density, factual summary of the business.
   - List markdown links to all primary canonical URLs with a 1-sentence description.
2. Customize `public/llms-full.txt`:
   - Detailed factual breakdown of services, capabilities, tech stack, and official contact information.
   - Optimize for AI citations across ChatGPT Search, Perplexity, Claude, and Gemini.

---

## Phase 6: Automated Verification & Go-Live Audit

1. Run the test script against the local development build:
   ```bash
   node tests/verify-seo-universal.mjs http://localhost:3000 --staging
   ```
2. Verify all gates:
   - [x] All routes return HTTP 200.
   - [x] Exactly one `<h1>` per page.
   - [x] All titles are unique and within 30–65 characters.
   - [x] All meta descriptions are within 70–165 characters.
   - [x] Absolute canonical URL present on every page.
   - [x] Complete Open Graph tags (`og:title`, `og:description`, `og:url`, `og:image`).
   - [x] JSON-LD scripts parse without syntax errors.
   - [x] Staging host returns `X-Robots-Tag: noindex, nofollow`.
   - [x] `/robots.txt`, `/sitemap.xml`, and `/llms.txt` return HTTP 200.
3. Fix any reported `FAIL` or `WARN` items before marking completion.
