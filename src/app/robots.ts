import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alriyadah.com'

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/dashboard',
        '/ar/dashboard',
        '/en/dashboard',
        '/ar/sign-in',
        '/en/sign-in',
        '/ar/sign-up',
        '/en/sign-up',
        '/ar/forgot-password',
        '/en/forgot-password',
        '/ar/reset-password',
        '/en/reset-password',
        '/ar/confirm',
        '/en/confirm',
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}

