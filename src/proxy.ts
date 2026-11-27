import { NextRequest, NextResponse } from 'next/server'
import redirects from '../config/seo-redirects.json'
import retired from '../config/seo-retired.json'
import siteConfig from '../config/seo-site-config.json'

const redirectMap = (redirects || {}) as Record<string, string>
const retiredPaths = new Set((retired || []) as string[])
const normalize = (p: string) => (p === '/' ? '/' : p.replace(/\/+$/, ''))

const CANONICAL_HOST = siteConfig.site.productionDomain
const APEX_HOST = siteConfig.site.apexDomain
const STAGING_DOMAINS = new Set(siteConfig.stagingDomains || [])

export function middleware(request: NextRequest) {
  const path = normalize(request.nextUrl.pathname)

  // 1. Resolve effective hostname across reverse proxies (Cloudflare, Nginx, Vercel, AWS ALB)
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.split(':')[0]?.trim()?.toLowerCase()
  const rawHost = request.headers.get('host')?.split(':')[0]?.trim()?.toLowerCase() || ''
  const host = forwardedHost || rawHost

  const isProdHost = host === CANONICAL_HOST
  const isApex = host === APEX_HOST
  const isStaging = !isProdHost && (
    STAGING_DOMAINS.has(host) ||
    host.includes('dev.') ||
    host.includes('staging.') ||
    host.includes('preview.') ||
    host.includes('vercel.app') ||
    process.env.APP_ENV === 'staging' ||
    process.env.NEXT_PUBLIC_APP_ENV === 'staging'
  )

  // 2. Attach X-Robots-Tag: noindex, nofollow on all staging/preview environments
  const attachStagingHeaders = (res: NextResponse) => {
    if (isStaging && !isProdHost) {
      res.headers.set('X-Robots-Tag', 'noindex, nofollow')
    }
    return res
  }

  // 3. Apex domain canonicalization (e.g. acmedigital.com -> www.acmedigital.com)
  if (isApex && APEX_HOST && CANONICAL_HOST && APEX_HOST !== CANONICAL_HOST) {
    const destinationPath = redirectMap[path] || request.nextUrl.pathname
    const destinationUrl = new URL(
      destinationPath + (destinationPath === path ? request.nextUrl.search : ''),
      `${siteConfig.site.protocol}${CANONICAL_HOST}`
    )
    return NextResponse.redirect(destinationUrl, 308)
  }

  // 4. 1-Hop 308 Permanent Redirects for renamed / legacy paths (Optional for new sites)
  const destination = redirectMap[path]
  if (destination) {
    const origin = isProdHost ? `${siteConfig.site.protocol}${CANONICAL_HOST}` : request.nextUrl.origin
    const url = new URL(destination, origin)
    // Strip obsolete tracking / session query parameters automatically
    const redirectRes = NextResponse.redirect(url, 308)
    return attachStagingHeaders(redirectRes)
  }

  // 5. HTTP 410 Gone for permanently deleted legacy paths (Optional for new sites)
  if (retiredPaths.size > 0 && retiredPaths.has(path)) {
    return new NextResponse('This resource has been permanently retired and removed.', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex'
      }
    })
  }

  // 6. Normal request pass-through with staging defense
  const response = NextResponse.next()
  return attachStagingHeaders(response)
}

export const proxy = middleware

export const config = {
  matcher: [
    '/((?!_next/|api/|favicon.ico|robots.txt|sitemap.xml|llms.txt|llms-full.txt|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|woff|woff2|pdf|xml|txt)$).*)'
  ]
}
