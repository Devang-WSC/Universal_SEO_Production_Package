// When copied into your project, you can use: import { ... } from '@/lib/seo-metadata'
import { createPageMetadata } from '../src/lib/seo-metadata'

/**
 * 1. Page Metadata
 * - Unique, descriptive title (45–65 characters)
 * - Concise, conversion-focused meta description (120–160 characters)
 * - Explicit absolute canonical URL
 * - Complete Open Graph & Twitter Card specifications
 */
export const metadata = createPageMetadata({
  title: 'Acme Digital | Enterprise Web & Mobile Software Engineering',
  description: 'Acme Digital designs and engineers high-performance web applications, native mobile apps, and scalable cloud platforms for global businesses.',
  path: '/'
})

export default function HomePage() {
  return (
    <main>
      {/* 2. STRICTLY EXACTLY ONE <h1> PER PAGE */}
      <section aria-label="Hero Introduction">
        <h1>Engineering Scalable Digital Platforms for High-Growth Enterprises</h1>
        <p>
          We architect purpose-built web and mobile solutions with proven reliability,
          accessible design, and sub-second performance.
        </p>
      </section>

      {/* 3. LOGICAL HEADING HIERARCHY (<h2> for major sections) */}
      <section aria-label="Core Capabilities">
        <h2>Our Engineering Capabilities</h2>
        <div>
          {/* Subsections use <h3> */}
          <h3>Enterprise Web Development</h3>
          <p>Modern Next.js and React full-stack architectures.</p>
          
          <h3>Native Mobile Applications</h3>
          <p>High-performance iOS Swift and Android Kotlin solutions.</p>

          <h3>Custom SaaS Architecture</h3>
          <p>Multi-tenant cloud infrastructure and API design.</p>
        </div>
      </section>
    </main>
  )
}
