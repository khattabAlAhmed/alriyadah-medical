'use client'

import React from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import { Timeline } from '@/components/ui/timeline'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Package, 
  Building2, 
  Layout, 
  ClipboardCheck, 
  Hammer,
  ArrowRight
} from 'lucide-react'

export default function ServicesContent() {
  const t = useTranslations('ServicePages')

  const services = [
    {
      key: 'medicalSuppliesProvision',
      icon: Package,
      href: 'medical-supplies-provision',
    },
    {
      key: 'managementAndOperation',
      icon: Building2,
      href: 'management-and-operation',
    },
    {
      key: 'furnishingAndPreparation',
      icon: Layout,
      href: 'furnishing-and-preparation',
    },
    {
      key: 'evaluationAndConsultations',
      icon: ClipboardCheck,
      href: 'evaluation-and-consultations',
    },
    {
      key: 'designAndConstruction',
      icon: Hammer,
      href: 'design-and-construction',
    }
  ]

  const timelineData = services.map((service) => ({
    title: t(`${service.key}.hero.title`),
    content: (
      <div>
        <p className="mb-6 text-base font-normal text-foreground md:text-lg">
          {t(`${service.key}.hero.description`)}
        </p>
        
        <Card className="p-6 mb-6 bg-card/50 hover:shadow-lg transition-shadow">
          <div className="flex items-start gap-4 mb-4">
            <service.icon className="w-10 h-10 text-primary flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {t(`${service.key}.hero.subtitle`)}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t(`${service.key}.hero.description`)}
              </p>
            </div>
          </div>
        </Card>

        <Button asChild className="w-full sm:w-auto">
          <Link href={`/services/${service.href}`}>
            {t(`${service.key}.cta.button`)}
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </div>
    ),
  }))

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Timeline data={timelineData} />
        </div>
      </section>
    </main>
  )
}

