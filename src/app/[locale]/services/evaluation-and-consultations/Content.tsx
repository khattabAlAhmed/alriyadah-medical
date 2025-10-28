'use client'

import React from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { 
  ClipboardCheck, 
  Stethoscope, 
  DollarSign, 
  Award, 
  Network,
  Target,
  FileSearch,
  BarChart3,
  Lightbulb,
  Rocket,
  ArrowRight
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

export default function EvaluationAndConsultationsContent() {
  const t = useTranslations('ServicePages.evaluationAndConsultations')

  const consultationTypes = [
    { key: 'operational', icon: ClipboardCheck },
    { key: 'clinical', icon: Stethoscope },
    { key: 'financial', icon: DollarSign },
    { key: 'quality', icon: Award },
    { key: 'technology', icon: Network },
    { key: 'strategic', icon: Target }
  ]

  const processPhases = [
    { key: 'phase1', icon: FileSearch, color: 'from-blue-500 to-cyan-600' },
    { key: 'phase2', icon: BarChart3, color: 'from-purple-500 to-pink-600' },
    { key: 'phase3', icon: Lightbulb, color: 'from-orange-500 to-red-600' },
    { key: 'phase4', icon: Rocket, color: 'from-green-500 to-emerald-600' }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-muted/20 to-background">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 lg:py-40 min-h-[600px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <ClipboardCheck className="w-20 h-20 text-primary mx-auto mb-6" />
            <Badge variant="secondary" className="mb-6 px-6 py-2 text-sm">
              {t('hero.subtitle')}
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
              {t('hero.title')}
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
              {t('hero.description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Consultation Types Grid */}
      <section className="py-16 md:py-24 -mt-20 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('consultationTypes.title')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('consultationTypes.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {consultationTypes.map((type, index) => {
              const IconComponent = type.icon
              return (
                <motion.div
                  key={type.key}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-t-primary">
                    <IconComponent className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {t(`consultationTypes.${type.key}.title`)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {t(`consultationTypes.${type.key}.description`)}
                    </p>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Phases */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('process.title')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              {t('process.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {processPhases.map((phase, index) => {
              const IconComponent = phase.icon
              return (
                <motion.div
                  key={phase.key}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full p-6 relative overflow-hidden border-2 border-primary/10 hover:border-primary/30 transition-colors">
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${phase.color}`}></div>
                    <div className="flex flex-col items-center text-center">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center mb-4`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-primary mb-2">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {t(`process.${phase.key}.title`)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {t(`process.${phase.key}.description`)}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="p-10 md:p-14 bg-gradient-to-br from-primary/5 to-secondary/5">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                {t('expertise.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t('expertise.subtitle')}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t('expertise.description')}
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="p-10 md:p-16 border-2 border-primary/20">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t('cta.title')}
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                {t('cta.description')}
              </p>
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="/contact">
                  {t('cta.button')}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

