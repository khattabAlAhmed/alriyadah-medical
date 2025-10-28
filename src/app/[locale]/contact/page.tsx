import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import ContactContent from './ContactContent'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'ContactPage' })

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
      canonical: `/contact`,
      languages: {
        'ar': '/ar/contact',
        'en': '/en/contact',
      },
    },
  }
}

export default async function ContactPage({ params }: Props) {
  return <ContactContent />
}

