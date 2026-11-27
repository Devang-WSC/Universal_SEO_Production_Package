#!/usr/bin/env node
/**
 * Universal Production SEO & Technical Health Verification Script
 * Zero external dependencies. Runs on Node.js 18+
 * 
 * Usage:
 *   node tests/verify-seo-universal.mjs https://www.yourdomain.com --production
 *   node tests/verify-seo-universal.mjs https://staging.yourdomain.com --staging
 */

import fs from 'node:fs'
import path from 'node:path'

const base = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '')
const isProd = process.argv.includes('--production')
const host = new URL(base).hostname

// Load configuration
let siteConfig = { site: { productionDomain: host } }
let redirectMap = {}
let retiredList = []

const resolveConfigPath = (filename) => {
  const directPath = path.resolve('config', filename)
  if (fs.existsSync(directPath)) return directPath
  const scriptDir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
  const packagePath = path.resolve(scriptDir, '..', 'config', filename)
  if (fs.existsSync(packagePath)) return packagePath
  return null
}

try {
  const p = resolveConfigPath('seo-site-config.json')
  if (p) siteConfig = JSON.parse(fs.readFileSync(p, 'utf8'))
} catch {}

try {
  const p = resolveConfigPath('seo-redirects.json')
  if (p) redirectMap = JSON.parse(fs.readFileSync(p, 'utf8'))
} catch {}

try {
  const p = resolveConfigPath('seo-retired.json')
  if (p) retiredList = JSON.parse(fs.readFileSync(p, 'utf8'))
} catch {}

const canonicalHost = siteConfig.site.productionDomain || host

// Default pages to test if sitemap or custom list isn't provided
const paths = [
  '/',
  '/what-we-offer',
  '/what-we-offer/web-development',
  '/what-we-offer/mobile-development',
  '/what-we-offer/software-solutions',
  '/view-our-work',
  '/know-us',
  '/why-us',
  '/contact-us',
  '/privacy-policy'
]

const results = []
const details = []

const add = (category, url, check, status, observed = '', expected = '') => {
  results.push({ category, url, check, status, observed: String(observed).slice(0, 200), expected: String(expected) })
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))', 'i'))
  return m ? (m[1] ?? m[2] ?? m[3]) : ''
}

const tags = (html, name) => [...html.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'gi'))].map(m => m[0])
const metas = (html, key, val) => tags(html, 'meta').filter(t => attr(t, key).toLowerCase() === val.toLowerCase()).map(t => attr(t, 'content'))
const links = (html, rel) => tags(html, 'link').filter(t => attr(t, 'rel').toLowerCase().split(/\s+/).includes(rel)).map(t => attr(t, 'href'))
const clean = s => s.replace(/<[^>]*>/g, ' ').replace(/&[^;\s]+;/g, ' ').replace(/\s+/g, ' ').trim()

const request = async (url, redirect = 'follow') => {
  try {
    const r = await fetch(url, {
      redirect,
      headers: { 'user-agent': 'Universal-SEO-Verifier/1.0' },
      signal: AbortSignal.timeout(15000)
    })
    return { status: r.status, headers: r.headers, url: r.url, text: await r.text() }
  } catch (e) {
    return { status: 0, headers: new Headers(), url, text: '', error: e.message }
  }
}

console.log(`\n🔍 Starting Universal SEO Audit on: ${base} (${isProd ? 'PRODUCTION MODE' : 'STAGING MODE'})\n`)

// 1. Audit Canonical Pages
for (const p of paths) {
  const u = base + p
  const r = await request(u)
  const html = r.text
  add('page', p, 'HTTP 200', r.status === 200 ? 'PASS' : 'FAIL', r.status, 200)

  if (r.status !== 200) {
    details.push({ path: p, error: r.error || 'Non-200 status' })
    continue
  }

  const title = clean((html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '')
  const descriptions = metas(html, 'name', 'description')
  const canon = links(html, 'canonical')
  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => clean(m[1]))
  const ogTitle = metas(html, 'property', 'og:title')
  const ogDesc = metas(html, 'property', 'og:description')
  const ogUrl = metas(html, 'property', 'og:url')
  const ogImage = metas(html, 'property', 'og:image')

  const expectedCanonical = 'https://' + canonicalHost + (p === '/' ? '/' : p)

  add('metadata', p, 'Title present', title.length > 0 ? 'PASS' : 'FAIL', title, 'non-empty')
  add('metadata', p, 'Title length advisory', title.length >= 30 && title.length <= 65 ? 'PASS' : 'WARN', `${title.length} chars`, '30–65 chars')
  add('metadata', p, 'One meta description', descriptions.length === 1 && descriptions[0].trim() ? 'PASS' : 'FAIL', descriptions.length, 1)
  if (descriptions[0]) {
    add('metadata', p, 'Description length advisory', descriptions[0].length >= 70 && descriptions[0].length <= 165 ? 'PASS' : 'WARN', `${descriptions[0].length} chars`, '70–165 chars')
  }

  add('canonical', p, 'Absolute canonical link', canon.length === 1 && canon[0].replace(/\/$/, '') === expectedCanonical.replace(/\/$/, '') ? 'PASS' : 'FAIL', canon.join(' | '), expectedCanonical)
  add('headings', p, 'Exactly one rendered H1', h1.length === 1 ? 'PASS' : 'WARN', h1.length, 1)

  add('social', p, 'Open Graph title', ogTitle.length === 1 && !!ogTitle[0] ? 'PASS' : 'WARN', ogTitle.length, 1)
  add('social', p, 'Open Graph description', ogDesc.length === 1 && !!ogDesc[0] ? 'PASS' : 'WARN', ogDesc.length, 1)
  add('social', p, 'Open Graph URL', ogUrl.length === 1 && !!ogUrl[0] ? 'PASS' : 'WARN', ogUrl.join(' | '), 'one absolute URL')
  add('social', p, 'Open Graph Image', ogImage.length >= 1 ? 'PASS' : 'WARN', ogImage.join(' | '), 'valid image URL')

  // JSON-LD Scripts validation
  const jsonScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m => /application\/ld\+json/i.test(attr(m[1], 'type')))
  let jsonValid = 0
  const jsonErrors = []
  for (const m of jsonScripts) {
    try {
      JSON.parse(m[2])
      jsonValid++
    } catch (e) {
      jsonErrors.push(e.message)
    }
  }
  add('structured-data', p, 'JSON-LD parseable', jsonErrors.length === 0 ? 'PASS' : 'FAIL', jsonErrors.join(' | ') || `${jsonValid} scripts`, 'valid JSON')

  // Robots meta tags
  const robots = metas(html, 'name', 'robots').join(',').toLowerCase()
  if (isProd) {
    add('indexing', p, 'Indexable on production', !robots.includes('noindex') ? 'PASS' : 'FAIL', robots || 'index, follow', 'indexable')
  } else {
    add('indexing', p, 'Noindex on staging', robots.includes('noindex') ? 'PASS' : 'REVIEW', robots || '(absent)', 'noindex, nofollow')
  }
}

// 2. Audit 308 Permanent Redirects
for (const [src, dst] of Object.entries(redirectMap)) {
  const r = await request(base + src, 'manual')
  const loc = r.headers.get('location') || ''
  let normalized = ''
  try {
    normalized = new URL(loc, base + src).pathname
  } catch {}
  add('redirects', src, 'Permanent redirect', [301, 308].includes(r.status) && normalized === dst ? 'PASS' : 'FAIL', `${r.status} -> ${loc}`, dst)
}

// 3. Audit 410 Gone for Retired URLs
for (const p of retiredList) {
  const r = await request(base + p, 'manual')
  add('retired', p, 'HTTP 410 Gone', r.status === 410 ? 'PASS' : 'FAIL', r.status, 410)
}

// 4. Audit XML Sitemap
const sitemap = await request(base + '/sitemap.xml')
add('sitemap', '/sitemap.xml', 'HTTP 200', sitemap.status === 200 ? 'PASS' : 'FAIL', sitemap.status, 200)

// 5. Audit Robots.txt
const robots = await request(base + '/robots.txt')
add('robots', '/robots.txt', 'HTTP 200', robots.status === 200 ? 'PASS' : 'FAIL', robots.status, 200)
if (robots.status === 200) {
  add('robots', '/robots.txt', 'Contains Sitemap reference', /sitemap\s*:/i.test(robots.text) ? 'PASS' : 'WARN', robots.text.slice(0, 100), 'Sitemap: URL')
}

// 6. Audit AI / LLMs Indexing Files
const llms = await request(base + '/llms.txt')
add('geo-ai', '/llms.txt', 'HTTP 200 text/plain', llms.status === 200 && (llms.headers.get('content-type') || '').includes('text') ? 'PASS' : 'FAIL', llms.status, 200)

// Summary calculation
const summary = Object.fromEntries(['PASS', 'WARN', 'REVIEW', 'FAIL'].map(s => [s, results.filter(r => r.status === s).length]))
const reportFolder = path.resolve('seo-test-results')
fs.mkdirSync(reportFolder, { recursive: true })

const suffix = isProd ? 'production' : 'staging'
fs.writeFileSync(path.join(reportFolder, `seo-report-${suffix}.json`), JSON.stringify({ testedAt: new Date().toISOString(), base, summary, results }, null, 2))

console.log('----------------------------------------------------')
console.log(`Results: PASS: ${summary.PASS} | WARN: ${summary.WARN} | REVIEW: ${summary.REVIEW} | FAIL: ${summary.FAIL}`)
console.log(`Full report saved to: ${reportFolder}/seo-report-${suffix}.json`)
console.log('----------------------------------------------------\n')

if (summary.FAIL > 0) {
  process.exitCode = 1
}
