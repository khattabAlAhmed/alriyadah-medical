import { getTranslations } from 'next-intl/server'
import ServicesContent from './ServicesContent'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations('ServicePages')

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  }
}

export default async function ServicesPage({ params }: Props) {
  return <ServicesContent />
}
