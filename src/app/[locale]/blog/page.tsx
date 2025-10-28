import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import BlogContent from './BlogContent'
import { mockCategories, getPostsByLocale } from '@/lib/mock-blog-data'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'BlogPage' })

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    openGraph: {
      title: t('metaTitle'),
      description: t('metaDescription'),
      type: 'website',
      locale: locale === 'ar' ? 'ar_YE' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('metaTitle'),
      description: t('metaDescription'),
    },
    alternates: {
      canonical: `/blog`,
      languages: {
        'ar': '/ar/blog',
        'en': '/en/blog',
      },
    },
  }
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params
  const posts = getPostsByLocale(locale)
  const categories = mockCategories

  return <BlogContent posts={posts} categories={categories} />
}

