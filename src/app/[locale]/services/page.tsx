import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import ServicesContent from './ServicesContent'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations('ServicePages')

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
      canonical: `/services`,
      languages: {
        'ar': '/ar/services',
        'en': '/en/services',
      },
    },
  }
}

export default async function ServicesPage({ params }: Props) {
  return <ServicesContent />
}
