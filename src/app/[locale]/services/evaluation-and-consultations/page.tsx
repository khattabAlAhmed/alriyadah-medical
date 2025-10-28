import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Content from './Content'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'ServicePages.evaluationAndConsultations' })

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
      canonical: `/services/evaluation-and-consultations`,
      languages: {
        'ar': '/ar/services/evaluation-and-consultations',
        'en': '/en/services/evaluation-and-consultations',
      },
    },
  }
}

export default async function EvaluationAndConsultationsPage({ params }: Props) {
  return <Content />
}

