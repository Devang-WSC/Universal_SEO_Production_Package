import siteConfig from '../../config/seo-site-config.json'

const BASE_URL = `${siteConfig.site.protocol}${siteConfig.site.productionDomain}`

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface ServiceSchemaInput {
  name: string
  description: string
  serviceType: string
  path: string
  image?: string
}

export interface ProductSchemaInput {
  name: string
  description: string
  path: string
  image: string
  brandName?: string
  price?: string
  currency?: string
  availability?: 'InStock' | 'OutOfStock' | 'PreOrder'
}

export interface ArticleSchemaInput {
  headline: string
  description: string
  path: string
  image: string
  datePublished: string
  dateModified?: string
  authorName?: string
  authorUrl?: string
}

/**
 * ==============================================================================
 * UNIVERSAL SCHEMA.ORG STRUCTURED DATA GENERATORS (JSON-LD)
 * Fully compliant with Google Rich Results, Schema.org, and Bing Webmaster standards.
 * ==============================================================================
 */

/**
 * 1. Organization Schema
 * Embed in root layout (app/layout.tsx)
 */
export function getOrganizationSchema() {
  const sameAsLinks = Object.values(siteConfig.social).filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: siteConfig.site.name,
    legalName: siteConfig.site.legalName,
    url: BASE_URL,
    logo: `${BASE_URL}/images/brand/logo.webp`,
    foundingDate: siteConfig.site.foundingYear,
    description: siteConfig.site.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.streetAddress,
      addressLocality: siteConfig.contact.city,
      addressRegion: siteConfig.contact.region,
      postalCode: siteConfig.contact.postalCode,
      addressCountry: siteConfig.contact.country
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contact.phone,
      contactType: 'customer service',
      email: siteConfig.contact.email,
      availableLanguage: siteConfig.contact.languages
    },
    sameAs: sameAsLinks
  }
}

/**
 * 2. WebSite Schema
 * Embed in root layout or homepage (app/page.tsx)
 */
export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: BASE_URL,
    name: siteConfig.site.name,
    description: siteConfig.site.description,
    publisher: {
      '@id': `${BASE_URL}/#organization`
    },
    inLanguage: siteConfig.site.defaultLocale
  }
}

/**
 * 3. BreadcrumbList Schema
 * Embed in all subpages, category pages, and inner service/product routes.
 * 
 * Example items:
 *   [
 *     { name: 'Home', path: '/' },
 *     { name: 'Services', path: '/services' },
 *     { name: 'Web Development', path: '/services/web-development' }
 *   ]
 */
export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const isAbsolute = item.path.startsWith('http')
      const targetUrl = isAbsolute
        ? item.path
        : `${BASE_URL}${item.path === '/' ? '/' : item.path.replace(/\/+$/, '')}`

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: targetUrl
      }
    })
  }
}

/**
 * 4. Service Schema
 * Embed on specific service landing pages (e.g. /services/web-development)
 */
export function getServiceSchema({ name, description, serviceType, path, image }: ServiceSchemaInput) {
  const cleanPath = path === '/' ? '/' : path.replace(/\/+$/, '')
  const serviceUrl = `${BASE_URL}${cleanPath}`

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name,
    description,
    serviceType,
    url: serviceUrl,
    image: image ? (image.startsWith('http') ? image : `${BASE_URL}${image}`) : undefined,
    provider: {
      '@id': `${BASE_URL}/#organization`
    },
    areaServed: 'Worldwide'
  }
}

/**
 * 5. Product Schema
 * Embed on eCommerce product pages or SaaS subscription plan pages
 */
export function getProductSchema({
  name,
  description,
  path,
  image,
  brandName = siteConfig.site.name,
  price,
  currency = 'USD',
  availability = 'InStock'
}: ProductSchemaInput) {
  const productUrl = `${BASE_URL}${path.replace(/\/+$/, '')}`
  const imageUrl = image.startsWith('http') ? image : `${BASE_URL}${image}`

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name,
    description,
    image: imageUrl,
    url: productUrl,
    brand: {
      '@type': 'Brand',
      name: brandName
    },
    offers: price
      ? {
          '@type': 'Offer',
          price,
          priceCurrency: currency,
          availability: `https://schema.org/${availability}`,
          url: productUrl
        }
      : undefined
  }
}

/**
 * 6. Article / Blog Post Schema
 * Embed on individual blog posts, case studies, or knowledge base articles
 */
export function getArticleSchema({
  headline,
  description,
  path,
  image,
  datePublished,
  dateModified = datePublished,
  authorName = siteConfig.site.name,
  authorUrl = BASE_URL
}: ArticleSchemaInput) {
  const articleUrl = `${BASE_URL}${path.replace(/\/+$/, '')}`
  const imageUrl = image.startsWith('http') ? image : `${BASE_URL}${image}`

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    headline,
    description,
    image: imageUrl,
    url: articleUrl,
    datePublished,
    dateModified,
    author: {
      '@type': 'Person',
      name: authorName,
      url: authorUrl
    },
    publisher: {
      '@id': `${BASE_URL}/#organization`
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl
    }
  }
}

/**
 * 7. FAQPage Schema
 * Embed on pages with FAQ accordions for Google expandable rich snippets
 */
export function getFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }
}

/**
 * 8. LocalBusiness Schema (Optional for businesses with a physical storefront / office)
 */
export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${BASE_URL}/#localbusiness`,
    name: siteConfig.site.name,
    url: BASE_URL,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.contact.streetAddress,
      addressLocality: siteConfig.contact.city,
      addressRegion: siteConfig.contact.region,
      postalCode: siteConfig.contact.postalCode,
      addressCountry: siteConfig.contact.country
    },
    priceRange: '$$$$'
  }
}
