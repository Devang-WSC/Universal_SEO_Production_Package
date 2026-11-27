# Vibe-Coding Master SEO Prompts

Use these copy-paste prompt templates with AI coding agents (Claude, Cursor, ChatGPT, Antigravity, GitHub Copilot) to automatically generate, implement, and audit enterprise SEO across any new web project.

---

## Prompt 1: Full-Site SEO Bootstrap (New Project)

> **Copy & paste into your AI agent:**
>
> ```markdown
> Act as a senior technical SEO engineer and Next.js architect.
> I want to implement complete, enterprise-grade SEO and AI readiness (GEO) for this project using modern App Router standards.
> 
> Project Details:
> - Brand Name: [e.g. Acme Digital]
> - Legal Company Name: [e.g. Acme Digital Solutions Inc.]
> - Production Domain: [e.g. www.acmedigital.com]
> - Apex Domain: [e.g. acmedigital.com]
> - Core Services / Products: [e.g. Enterprise Web & Mobile App Development]
> - Primary Contact Email & Phone: [e.g. hello@acmedigital.com, +1-800-555-0199]
> - Headquarters: [e.g. Austin, TX, USA]
> 
> Requirements:
> 1. Set up a central configuration file `config/seo-site-config.json` with the details above.
> 2. Create `src/lib/seo-metadata.ts` with a helper function `createPageMetadata({ title, description, path, ogImage })` that outputs:
>    - Clean titles (30-65 chars) and meta descriptions (120-160 chars)
>    - Absolute canonical URL matching the production domain
>    - Complete Open Graph tags (og:title, og:description, og:url, og:site_name, og:image 1200x630, og:type, og:locale)
>    - Twitter summary_large_image card tags
>    - Automatic staging defense (noindex, nofollow on preview/dev domains)
> 3. Create `src/lib/seo-schema.ts` generating valid Schema.org JSON-LD:
>    - Organization schema (with address, contactPoint, and sameAs links)
>    - WebSite schema
>    - BreadcrumbList schema helper for nested pages
> 4. Create `src/app/robots.ts` and `src/app/sitemap.ts` for dynamic `/robots.txt` and `/sitemap.xml`.
> 5. Create `src/middleware.ts` to:
>    - Redirect apex domain to www via 308 permanent redirect
>    - Attach `X-Robots-Tag: noindex, nofollow` on all staging/preview hosts
>    - Support 1-hop 308 redirects from `config/seo-redirects.json`
>    - Return HTTP 410 Gone for retired paths in `config/seo-retired.json`
> 6. Create `public/llms.txt` and `public/llms-full.txt` formatted for AI crawlers (Perplexity, ChatGPT, Claude).
> 7. Strict syntax: follow clean TypeScript conventions without trailing commas or unnecessary semicolons.
> ```

---

## Prompt 2: On-Page Meta & Heading Hierarchy Audit

> **Copy & paste into your AI agent:**
>
> ```markdown
> Audit all existing `page.tsx` files in `src/app/` to ensure strict on-page SEO compliance:
> 
> 1. Headings check:
>    - Verify that every single page contains EXACTLY ONE `<h1>` element.
>    - Ensure section headings follow a clean hierarchical tree (`<h1>` -> `<h2>` -> `<h3>`) without skipping levels.
> 
> 2. Metadata check:
>    - Every page must export an explicit `metadata` object using `createPageMetadata()`.
>    - Titles must be unique, descriptive, and between 30 and 65 characters.
>    - Descriptions must be between 120 and 160 characters.
>    - Ensure canonical URL is explicitly set to the absolute production path.
> 
> 3. Accessibility & Media:
>    - Ensure all `<img>` or `<Image>` tags have meaningful, descriptive `alt` text.
>    - Ensure all decorative SVGs have `aria-hidden="true"`.
> 
> Output a markdown summary table showing Route, H1 text, Title character count, and Description character count.
> ```

---

## Prompt 3: Staging Defense & Redirection Setup

> **Copy & paste into your AI agent:**
>
> ```markdown
> Implement strict staging protection and legacy redirection in Next.js middleware:
> 
> 1. Host header resolution:
>    - Read `x-forwarded-host` and `host` to handle Cloudflare, Nginx, or Vercel proxies reliably.
> 
> 2. Staging Shield:
>    - If the incoming host is NOT the production domain (e.g. matches `dev.*`, `staging.*`, `preview.*`, `*.vercel.app`), attach `X-Robots-Tag: noindex, nofollow` HTTP header to EVERY response.
>    - In `src/app/robots.ts`, output `Disallow: /` whenever running in a non-production environment.
> 
> 3. Canonical Apex Enforcement:
>    - If host matches `apexDomain` (e.g. `domain.com`), 308 redirect immediately to `https://www.domain.com`.
> 
> 4. Redirection & Retired handling:
>    - Load `config/seo-redirects.json` and 308 redirect any matching path, stripping obsolete query strings.
>    - Load `config/seo-retired.json` and return a raw 410 Gone response with `X-Robots-Tag: noindex`.
> ```

---

## Prompt 4: Generative Engine Optimization (GEO & llms.txt)

> **Copy & paste into your AI agent:**
>
> ```markdown
> Create comprehensive AI search and LLM indexing files following the standard `llms.txt` format:
> 
> 1. Create `public/llms.txt`:
>    - Plain markdown summary of the company, primary services, and key target keywords.
>    - Clean list of markdown links pointing to all primary canonical URLs with a 1-sentence description.
>    - Link to `llms-full.txt` under an optional section.
> 
> 2. Create `public/llms-full.txt`:
>    - Detailed factual breakdown of company background, verified service offerings, tech stack proficiencies, case study highlights, contact information, and core FAQs.
>    - High information density, zero marketing buzzwords, strictly factual.
> 
> 3. Update `src/app/robots.ts` and `src/middleware.ts` to ensure `/llms.txt` and `/llms-full.txt` are publicly crawlable and served with `Content-Type: text/plain; charset=utf-8`.
> ```

---

## Prompt 5: Run Automated SEO Verification

> **Copy & paste into your AI agent:**
>
> ```markdown
> Run the automated verification script `tests/verify-seo-universal.mjs` against `http://localhost:3000` (or our staging/production URL).
> 
> Inspect the results table:
> - Are there any non-200 HTTP codes?
> - Are any titles missing or over 65 characters?
> - Are any meta descriptions missing or over 165 characters?
> - Does every page have exactly one `<h1>`?
> - Are all canonical tags matching the production domain?
> - Are JSON-LD schemas valid JSON without parsing errors?
> - Are `llms.txt`, `robots.txt`, and `sitemap.xml` accessible?
> 
> If any check reports FAIL or WARN, immediately propose and implement the exact fix.
> ```
