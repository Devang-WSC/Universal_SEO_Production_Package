import type { MetadataRoute } from 'next'
import siteConfig from '../../config/seo-site-config.json'

const BASE_URL = `${siteConfig.site.protocol}${siteConfig.site.productionDomain}`

export default function robots(): MetadataRoute.Robots {
  const isStaging = process.env.APP_ENV === 'staging' ||
    process.env.NEXT_PUBLIC_APP_ENV === 'staging' ||
    process.env.VERCEL_ENV === 'preview'

  // Defense: Staging environments completely disallow crawler indexing
  if (isStaging) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/'
        }
      ]
    }
  }

  // Production: Allow all public routes, disallow private endpoints
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/private/']
      }
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL
  }
}
