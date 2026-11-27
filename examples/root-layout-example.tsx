import type { Metadata } from 'next'
// When copied into your project, you can use: import { ... } from '@/lib/seo-metadata'
import { createRootLayoutMetadata } from '../src/lib/seo-metadata'
import { getOrganizationSchema, getWebSiteSchema } from '../src/lib/seo-schema'
import JsonLd from '../src/components/JsonLd'

export const metadata: Metadata = createRootLayoutMetadata()

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  // Global Structured Data: Organization & WebSite
  const globalSchemas = [
    getOrganizationSchema(),
    getWebSiteSchema()
  ]

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {/* Global JSON-LD Schema.org Structured Data */}
        <JsonLd data={globalSchemas} />
      </head>
      <body>
        <a href="#main-content" className="sr-only">
          Skip to main content
        </a>
        <header>
          {/* Global Site Navigation */}
        </header>
        <div id="main-content">
          {children}
        </div>
        <footer>
          {/* Global Footer */}
        </footer>
      </body>
    </html>
  )
}
