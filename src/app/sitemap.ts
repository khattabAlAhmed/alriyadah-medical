import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/mock-blog-data'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alriyadah-medical.com'

const locales = ['ar', 'en']

// Static pages that exist for both locales
const staticPages = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' as const }, // home
  { path: 'about-us', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: 'contact', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: 'services', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: 'blog', priority: 0.6, changeFrequency: 'weekly' as const },
]

// Service pages
const servicePages = [
  'design-and-construction',
  'evaluation-and-consultations',
  'furnishing-and-preparation',
  'management-and-operation',
  'medical-supplies-provision',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = []

  // Process static pages
  staticPages.forEach((page) => {
    const urls: Record<string, string> = {}
    
    // Build URLs for both locales
    locales.forEach(locale => {
      const url = page.path
        ? `${BASE_URL}/${locale}/${page.path}`
        : `${BASE_URL}/${locale}`
      urls[locale] = url
    })

    // Create entry for each locale with alternates
    const alternates = { languages: { ar: urls.ar, en: urls.en } }
    locales.forEach(locale => {
      sitemapEntries.push({
        url: urls[locale],
        lastModified: new Date(),
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates,
      })
    })
  })

  // Process service pages
  servicePages.forEach(service => {
    const urls: Record<string, string> = {}
    
    // Build URLs for both locales
    locales.forEach(locale => {
      urls[locale] = `${BASE_URL}/${locale}/services/${service}`
    })

    // Create entry for each locale with alternates
    const alternates = { languages: { ar: urls.ar, en: urls.en } }
    locales.forEach(locale => {
      sitemapEntries.push({
        url: urls[locale],
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates,
      })
    })
  })

  // Process blog posts
  const allPosts = getAllPosts()
  
  allPosts.forEach(post => {
    const urls: Record<string, string> = {}
    
    // Build URLs for available locales
    if (post.isArabic) {
      urls.ar = `${BASE_URL}/ar/blog/${post.slug}`
    }
    if (post.isEnglish) {
      urls.en = `${BASE_URL}/en/blog/${post.slug}`
    }

    // Create entry for each available locale with alternates if post exists in both
    const alternates = post.isArabic && post.isEnglish 
      ? { languages: { ar: urls.ar, en: urls.en } }
      : undefined
    
    Object.entries(urls).forEach(([locale, url]) => {
      sitemapEntries.push({
        url,
        lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
        ...(alternates && { alternates }),
      })
    })
  })

  return sitemapEntries
}
