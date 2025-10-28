import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Content from './Content'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'ServicePages.managementAndOperation' })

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
      canonical: `/services/management-and-operation`,
      languages: {
        'ar': '/ar/services/management-and-operation',
        'en': '/en/services/management-and-operation',
      },
    },
  }
}

export default async function ManagementAndOperationPage({ params }: Props) {
  return <Content />
}

