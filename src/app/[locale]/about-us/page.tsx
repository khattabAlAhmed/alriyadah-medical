import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import AboutUsContent from './AboutUsContent'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'AboutUsPage' })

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
      canonical: `/about-us`,
      languages: {
        'ar': '/ar/about-us',
        'en': '/en/about-us',
      },
    },
  }
}

export default async function AboutUsPage({ params }: Props) {
  return <AboutUsContent />
}
