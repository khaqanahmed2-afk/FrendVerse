import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://friendverse.example'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/card/*'], // prevent indexing user cards if privacy is a concern, but it's public. Let's allow everything.
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
