import { MetadataRoute } from 'next'
import { getSiteURL } from '@/lib/utils'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteURL()

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/auth/callback'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
