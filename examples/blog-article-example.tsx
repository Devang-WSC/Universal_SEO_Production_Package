import Link from 'next/link'
// When copied into your project, you can use: import { ... } from '@/lib/seo-metadata'
import { createPageMetadata } from '../src/lib/seo-metadata'
import { getBreadcrumbSchema, getArticleSchema } from '../src/lib/seo-schema'
import JsonLd from '../src/components/JsonLd'

// Simulated article data
const ARTICLE = {
  slug: 'nextjs-performance-optimization-guide',
  title: 'Next.js Performance Optimization: How to Achieve 100/100 Lighthouse',
  description: 'A comprehensive engineering guide on Core Web Vitals, LCP subpart optimization, and static Next.js App Router performance.',
  datePublished: '2026-03-15T09:00:00Z',
  dateModified: '2026-03-20T14:30:00Z',
  author: 'Jane Doe',
  image: '/images/blog/lighthouse-optimization.webp'
}

const PAGE_PATH = `/blog/${ARTICLE.slug}`

export const metadata = createPageMetadata({
  title: ARTICLE.title,
  description: ARTICLE.description,
  path: PAGE_PATH,
  ogImage: ARTICLE.image
})

export default function BlogPostPage() {
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: ARTICLE.title, path: PAGE_PATH }
  ]

  const articleSchema = getArticleSchema({
    headline: ARTICLE.title,
    description: ARTICLE.description,
    path: PAGE_PATH,
    image: ARTICLE.image,
    datePublished: ARTICLE.datePublished,
    dateModified: ARTICLE.dateModified,
    authorName: ARTICLE.author
  })

  return (
    <article>
      {/* 1. Article & BreadcrumbList JSON-LD Schema */}
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbItems),
          articleSchema
        ]}
      />

      {/* 2. Visual Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/blog">Blog</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{ARTICLE.title}</li>
        </ol>
      </nav>

      {/* 3. Exactly One <h1> for Article Title */}
      <header>
        <h1>{ARTICLE.title}</h1>
        <div>
          <span>By {ARTICLE.author}</span>
          <time dateTime={ARTICLE.datePublished}>
            Published on March 15, 2026
          </time>
        </div>
      </header>

      {/* 4. Article Content with <h2> & <h3> Subheadings */}
      <section>
        <h2>Understanding LCP Subparts: TTFB, Load Delay, and Render Delay</h2>
        <p>Optimizing Largest Contentful Paint requires breaking down the request waterfall...</p>
        
        <h3>1. Eliminating Resource Load Delay</h3>
        <p>Using responsive image preloads with matching srcSet and sizes attributes...</p>
      </section>
    </article>
  )
}
