# Universal SEO & GEO Production Package

### Complete, AI-Ready SEO Infrastructure for Modern Web Projects

A modular, production-oriented SEO infrastructure for implementing comprehensive Technical SEO, On-Page SEO, Schema.org Structured Data, Generative Engine Optimization (GEO), AI discoverability, redirects, and staging protection across modern web applications.

Designed for developers, agencies, and AI coding agents. Use this repository as a universal implementation blueprint to bring your website's SEO infrastructure to production-ready standards.

Compatible with AI coding workflows powered by **Antigravity, Cursor, Claude Code, Windsurf, GitHub Copilot, ChatGPT**, and other coding agents capable of accessing repositories and modifying project files.

---

## 🚀 Implement SEO With AI — Copy, Paste & Run

No need to manually download this package, copy its files, or configure the implementation manually.

Open your website's project in your AI coding agent, paste the prompt below, and let the agent use this repository as its implementation blueprint.

### AI Implementation Prompt

> **Implement complete, production-ready SEO and GEO across this project using the Universal SEO & GEO Production Package: https://github.com/Devang-WSC/Universal_SEO_Production_Package.git**
>
> Read and follow the repository's `AGENT_INSTRUCTIONS.md` completely. Execute all implementation phases, adapt everything to the existing project architecture, implement all applicable requirements, and run the provided verification tests. Do not stop at analysis or recommendations — implement, verify, and fix issues directly in the codebase.

<details>
<summary><strong>What the AI agent is instructed to implement</strong></summary>

- Technical SEO and On-Page SEO
- Page-specific metadata, canonical URLs, Open Graph and Twitter metadata
- Heading hierarchy and exactly one `<h1>` per page
- Schema.org structured data and JSON-LD
- XML sitemap and robots.txt
- GEO and AI search discoverability (`llms.txt` and `llms-full.txt`)
- Redirect management and 410 Gone handling
- Staging environment protection and indexing safeguards
- SEO configuration and project-wide integration
- Automated SEO verification and issue fixing

The agent must follow the repository's `AGENT_INSTRUCTIONS.md` as the primary implementation specification, including all phases, requirements, examples, and verification procedures.

</details>

<text color="success" weight="medium">One prompt. One repository. Complete SEO implementation.</text>

---

## 📦 Package Structure

```text
Universal_SEO_Production_Package/
├── README.md
├── AGENT_INSTRUCTIONS.md
├── config/
│   ├── README.md
│   ├── seo-site-config.json
│   ├── seo-redirects.json
│   └── seo-retired.json
├── docs/
│   ├── MASTER_IMPLEMENTATION_GUIDE.md
│   └── VIBE_CODING_SEO_PROMPTS.md
├── examples/
│   ├── root-layout-example.tsx
│   ├── homepage-example.tsx
│   ├── service-page-example.tsx
│   └── blog-article-example.tsx
├── src/
│   ├── app/
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   └── JsonLd.tsx
│   ├── lib/
│   │   ├── seo-metadata.ts
│   │   └── seo-schema.ts
│   └── proxy.ts
├── public/
│   ├── llms.txt
│   └── llms-full.txt
└── tests/
    └── verify-seo-universal.mjs
```

### Package Overview

| File / Directory | Description |
|---|---|
| `AGENT_INSTRUCTIONS.md` | Complete AI implementation protocol containing all phases, requirements, and implementation rules. |
| `config/` | Centralized SEO configuration, permanent redirects, and retired URL management. |
| `docs/` | Human implementation documentation and AI coding prompts. |
| `examples/` | Reference implementations for layouts, homepages, service pages, and blog articles. |
| `src/app/` | Dynamic robots.txt and XML sitemap generation. |
| `src/components/` | Reusable JSON-LD structured data component. |
| `src/lib/` | SEO metadata utilities and Schema.org generators. |
| `src/proxy.ts` | Request-level SEO protection, canonical host handling, redirects, and retired URL handling. |
| `public/` | AI discoverability files (`llms.txt` and `llms-full.txt`). |
| `tests/` | Automated SEO verification CLI. |

---

## ⚙️ Configuration

The package centralizes essential SEO configuration and URL management.

| Feature | File | Purpose | New Website | Migrated Website |
|---|---|---|---|---|
| Site Configuration | `seo-site-config.json` | Brand, canonical domain, business details, contact information, and social profiles. | Required | Required |
| Permanent Redirects | `seo-redirects.json` | Map legacy or renamed URLs to their new destinations using permanent redirects. | Keep empty `{}` | Map old → new URLs |
| Retired URLs | `seo-retired.json` | Identify permanently removed pages for HTTP 410 Gone handling. | Keep empty `[]` | List retired URLs |

> **For new websites:** Keep `seo-redirects.json` empty (`{}`) and `seo-retired.json` empty (`[]`) unless specific redirect or retirement requirements exist.
>
> **For migrated websites:** Carefully map old URLs to their corresponding new URLs and identify genuinely retired pages to preserve SEO integrity and prevent unnecessary redirect chains.

Refer to [`config/README.md`](config/README.md) for configuration details.

---

## 🧪 Automated SEO Verification

The package includes a zero-dependency Node.js verification script to validate applicable SEO implementation requirements against a local website or deployed environment.

### Verify a local development build

```bash
node tests/verify-seo-universal.mjs http://localhost:3000 --staging
```

### Verify a production website

```bash
node tests/verify-seo-universal.mjs https://www.yourdomain.com --production
```

The verification script helps identify SEO implementation issues and validates applicable requirements defined by the package.

---

## 📚 Documentation

- **[AI Agent Instructions](AGENT_INSTRUCTIONS.md)** — Complete implementation protocol for coding agents.
- **[Configuration Guide](config/README.md)** — Site configuration, redirects, and retired URLs.
- **[Master Implementation Guide](docs/MASTER_IMPLEMENTATION_GUIDE.md)** — Human-friendly integration guide.
- **[Vibe-Coding SEO Prompts](docs/VIBE_CODING_SEO_PROMPTS.md)** — Prompts for AI-powered implementation workflows.

---

## 🎯 Project Goal

Make comprehensive SEO and GEO implementation repeatable, structured, verifiable, and AI-agent-ready across web projects.

Instead of rebuilding SEO infrastructure from scratch for every project, use this repository as a reusable implementation standard that coding agents can adapt to the project's framework, architecture, content, and business requirements.

<text color="success" weight="medium">Build it. Optimize it. Verify it. Make it discoverable.</text>

---

