import type { Metadata } from 'next'
import siteConfig from '../../config/seo-site-config.json'

const BASE_URL = `${siteConfig.site.protocol}${siteConfig.site.productionDomain}`

export interface SEOPageInput {
  title: string
  description: string
  path: string
  ogImage?: string
  keywords?: string[]
  noIndex?: boolean
}

/**
 * Universal Root Layout Metadata Generator (for app/layout.tsx)
 * Defines the global metadataBase, title template, and default social cards.
 */
export function createRootLayoutMetadata(): Metadata {
  const isStaging = process.env.APP_ENV === 'staging' ||
    process.env.NEXT_PUBLIC_APP_ENV === 'staging' ||
    process.env.VERCEL_ENV === 'preview'

  const defaultOgImage = `${BASE_URL}/images/og/og-default.webp`

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: `${siteConfig.site.name} | ${siteConfig.site.description}`,
      template: `%s | ${siteConfig.site.name}`
    },
    description: siteConfig.site.description,
    authors: [{ name: siteConfig.site.name }],
    creator: siteConfig.site.name,
    publisher: siteConfig.site.legalName,
    openGraph: {
      title: `${siteConfig.site.name} | ${siteConfig.site.description}`,
      description: siteConfig.site.description,
      url: BASE_URL,
      siteName: siteConfig.site.name,
      locale: siteConfig.site.defaultLocale,
      type: 'website',
      images: [
        {
          url: defaultOgImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.site.name} — ${siteConfig.site.description}`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: `${siteConfig.site.name} | ${siteConfig.site.description}`,
      description: siteConfig.site.description,
      creator: siteConfig.social.twitterHandle,
      images: [defaultOgImage]
    },
    robots: isStaging
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true
          }
        }
      : {
          index: true,
          follow: true
        }
  }
}

/**
 * Universal Page Metadata Generator (for app/**\/page.tsx)
 * Handles individual Canonical URLs, Open Graph, Twitter Cards, Robots, and Branding seamlessly.
 */
export function createPageMetadata({
  title,
  description,
  path,
  ogImage = '/images/og/og-default.webp',
  keywords,
  noIndex = false
}: SEOPageInput): Metadata {
  const cleanPath = path === '/' ? '/' : path.replace(/\/+$/, '')
  const canonicalUrl = `${BASE_URL}${cleanPath}`
  const imageUrl = ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`

  const isStaging = process.env.APP_ENV === 'staging' ||
    process.env.NEXT_PUBLIC_APP_ENV === 'staging' ||
    process.env.VERCEL_ENV === 'preview' ||
    noIndex

  return {
    title,
    description,
    keywords,
    authors: [{ name: siteConfig.site.name }],
    creator: siteConfig.site.name,
    publisher: siteConfig.site.legalName,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.site.name,
      locale: siteConfig.site.defaultLocale,
      type: 'website',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} | ${siteConfig.site.name}`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      creator: siteConfig.social.twitterHandle,
      images: [imageUrl]
    },
    robots: isStaging
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true
          }
        }
      : {
          index: true,
          follow: true
        }
  }
}
