# Universal SEO & GEO Production Package
### Complete, Vibe-Coding Ready SEO Infrastructure for Web Projects

A battle-tested, modular package for implementing high-authority Technical SEO, On-Page Optimization, Schema.org Structured Data, Generative Engine Optimization (GEO / `llms.txt`), and Staging Defense across modern web applications.

Designed to be **open-source ready**: point any AI coding agent (Antigravity, Cursor, Claude Code, ChatGPT, Windsurf, Copilot) to this repository and tell it to implement edge-to-edge SEO on any project.

---

## 📦 What's Inside

```
Universal_SEO_Production_Package/
├── README.md                           # Master Overview & Quick Start
├── AGENT_INSTRUCTIONS.md               # 🤖 Turnkey instruction protocol for AI Agents
├── config/
│   ├── README.md                       # Comprehensive guide to config & redirects
│   ├── seo-site-config.json            # Central brand, domain, and contact settings
│   ├── seo-redirects.json              # 1-hop 308 permanent redirect mapping (optional for new sites)
│   └── seo-retired.json                # 410 Gone list for retired legacy pages (optional for new sites)
├── docs/
│   ├── MASTER_IMPLEMENTATION_GUIDE.md  # 10-minute human integration walk-through
│   └── VIBE_CODING_SEO_PROMPTS.md      # Copy-paste prompts for AI tools
├── examples/
│   ├── root-layout-example.tsx         # Complete app/layout.tsx with global schemas & metadata
│   ├── homepage-example.tsx            # Complete app/page.tsx with single <h1> & metadata
│   ├── service-page-example.tsx        # Inner service page with BreadcrumbList & Service schemas
│   └── blog-article-example.tsx        # Blog article with Article schema & dynamic Open Graph
├── src/
│   ├── app/
│   │   ├── robots.ts                   # Dynamic robots.txt (supports staging defense)
│   │   └── sitemap.ts                  # Dynamic XML sitemap generator
│   ├── components/
│   │   └── JsonLd.tsx                  # Universal Server Component for JSON-LD schemas
│   ├── lib/
│   │   ├── seo-metadata.ts             # Metadata helper (Titles, Canonical, OG, Twitter)
│   │   └── seo-schema.ts               # JSON-LD Schema generators (Org, WebSite, Breadcrumbs, Service, Article)
│   └── proxy.ts                        # Edge middleware (Apex 308, Staging noindex, 1-hop redirects, 410 gone)
├── public/
│   ├── llms.txt                        # Standardized AI search index (Perplexity, ChatGPT, Claude)
│   └── llms-full.txt                   # Deep-context markdown knowledge base for LLMs
└── tests/
    └── verify-seo-universal.mjs        # Automated zero-dependency verification CLI script
```

---

## ⚡ Key Concepts: Redirects vs. Retired (When to Use)

| Feature | File | Purpose | New Sites? | Migrated Sites? |
|---|---|---|---|---|
| **Site Config** | `seo-site-config.json` | Brand info, canonical domains, phone, address, social links | **Mandatory** | **Mandatory** |
| **308 Redirects** | `seo-redirects.json` | 1-hop permanent redirects for renamed or moved URLs | **Leave `{}` (empty)** | **Map old $\to$ new** |
| **410 Gone** | `seo-retired.json` | Permanently deleted pages Google should de-index immediately | **Leave `[]` (empty)** | **List dead URLs** |

> [!TIP]
> If you are building a **brand-new website**, you do NOT need legacy redirects! Simply keep `seo-redirects.json` as `{}` and `seo-retired.json` as `[]`. The middleware will cleanly bypass redirect checks with zero overhead.

---

## 🤖 How to Use With an AI Agent (Antigravity, Cursor, Claude)

Give this exact prompt to your AI agent in any project repository:

> *"Read `Universal_SEO_Production_Package/AGENT_INSTRUCTIONS.md` and implement complete, edge-to-edge SEO and GEO on this website. Follow all 6 phases, verify exactly one `<h1>` per page, add JSON-LD schemas, configure staging defense, and run the verification test script until all checks pass."*

The AI agent will read the protocol and automatically execute the entire implementation.

---

## 🧪 Automated Verification Script

Run the zero-dependency Node test script to audit any local or deployed URL:

```bash
# Verify local build
node tests/verify-seo-universal.mjs http://localhost:3000 --staging

# Verify production deployment
node tests/verify-seo-universal.mjs https://www.yourdomain.com --production
```
