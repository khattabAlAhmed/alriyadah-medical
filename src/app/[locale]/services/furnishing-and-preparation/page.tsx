import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Content from './Content'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'ServicePages.furnishingAndPreparation' })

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
      canonical: `/services/furnishing-and-preparation`,
      languages: {
        'ar': '/ar/services/furnishing-and-preparation',
        'en': '/en/services/furnishing-and-preparation',
      },
    },
  }
}

export default async function FurnishingAndPreparationPage({ params }: Props) {
  return <Content />
}

