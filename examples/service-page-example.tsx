import Link from 'next/link'
// When copied into your project, you can use: import { ... } from '@/lib/seo-metadata'
import { createPageMetadata } from '../src/lib/seo-metadata'
import { getBreadcrumbSchema, getServiceSchema } from '../src/lib/seo-schema'
import JsonLd from '../src/components/JsonLd'

const PAGE_PATH = '/what-we-offer/web-development'

export const metadata = createPageMetadata({
  title: 'Custom Web Design & Full-Stack Development Services',
  description: 'Enterprise web development delivering accessible, high-performance web applications, portals, and e-commerce platforms engineered on Next.js.',
  path: PAGE_PATH
})

export default function WebDevelopmentPage() {
  const breadcrumbItems = [
    { name: 'Home', path: '/' },
    { name: 'What We Offer', path: '/what-we-offer' },
    { name: 'Web Development', path: PAGE_PATH }
  ]

  const serviceData = {
    name: 'Custom Web Design & Full-Stack Development',
    description: 'Enterprise web development delivering accessible, high-performance web applications and digital platforms.',
    serviceType: 'Web Development Services',
    path: PAGE_PATH,
    image: '/images/services/web-development.webp'
  }

  return (
    <main>
      {/* 1. Rich JSON-LD Structured Data: BreadcrumbList + Service */}
      <JsonLd
        data={[
          getBreadcrumbSchema(breadcrumbItems),
          getServiceSchema(serviceData)
        ]}
      />

      {/* 2. Visual Breadcrumb Navigation with Semantic Markup */}
      <nav aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/what-we-offer">What We Offer</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">Web Development</li>
        </ol>
      </nav>

      {/* 3. Exactly One <h1> Element */}
      <header>
        <h1>Custom Web Design & Full-Stack Development</h1>
        <p>
          Purpose-built web platforms engineered for speed, search visibility,
          and conversion performance.
        </p>
      </header>

      {/* 4. Structured <h2> Subsections */}
      <section>
        <h2>Technical Capabilities & Architecture</h2>
        <h3>Server-Side Rendering (SSR) & Static Site Generation (SSG)</h3>
        <p>Achieve sub-second load times and 100/100 Core Web Vitals.</p>
        
        <h3>API & Database Integration</h3>
        <p>Robust REST and GraphQL endpoints backed by PostgreSQL or serverless databases.</p>
      </section>
    </main>
  )
}
