import type { MetadataRoute } from 'next'
import siteConfig from '../../config/seo-site-config.json'

const BASE_URL = `${siteConfig.site.protocol}${siteConfig.site.productionDomain}`

type ChangeFrequency =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never'

interface SitemapRouteConfig {
  path: string
  priority: number
  changeFrequency: ChangeFrequency
}

// Configure your public canonical pages here
const ROUTES: SitemapRouteConfig[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/what-we-offer', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/what-we-offer/web-development', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/what-we-offer/mobile-development', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/what-we-offer/software-solutions', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/view-our-work', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/know-us', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/why-us', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact-us', priority: 0.85, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' }
]

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date()

  return ROUTES.map(route => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: currentDate,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }))
}
