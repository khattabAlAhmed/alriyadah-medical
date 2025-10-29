'use client'

import React from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { 
  Package, 
  Shield, 
  Truck, 
  Users, 
  DollarSign, 
  Wrench,
  Activity,
  Stethoscope,
  Microscope,
  Bed,
  Scissors,
  Monitor,
  Heart
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { WavyBackground } from '@/components/ui/wavy-background'
import { Link } from '@/i18n/navigation'

export default function MedicalSuppliesProvisionContent() {
  const t = useTranslations('ServicePages.medicalSuppliesProvision')

  const benefits = [
    {
      key: 'qualityAssurance',
      icon: Shield,
      color: 'from-green-500 to-emerald-600'
    },
    {
      key: 'wideRange',
      icon: Package,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      key: 'fastDelivery',
      icon: Truck,
      color: 'from-orange-500 to-red-600'
    },
    {
      key: 'expertSupport',
      icon: Users,
      color: 'from-purple-500 to-pink-600'
    },
    {
      key: 'competitivePrices',
      icon: DollarSign,
      color: 'from-emerald-500 to-teal-600'
    },
    {
      key: 'maintenance',
      icon: Wrench,
      color: 'from-indigo-500 to-blue-600'
    }
  ]

  const categories = [
    { key: 'medicalEquipment', icon: Activity },
    { key: 'laboratorySupplies', icon: Microscope },
    { key: 'hospitalFurniture', icon: Bed },
    { key: 'surgicalInstruments', icon: Scissors },
    { key: 'diagnosticEquipment', icon: Monitor },
    { key: 'criticalCare', icon: Heart }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden dark">
        <WavyBackground
          containerClassName="relative py-20 md:py-32 lg:py-40 min-h-[600px] bg-background"
          className="w-full max-w-7xl"
          colors={['#00a48b', '#38bdf8', '#818cf8']}
          waveWidth={50}
          blur={10}
          speed="slow"
          waveOpacity={0.5}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-5xl mx-auto text-center"
            >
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
        </WavyBackground>
      </section>

      {/* Overview Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="p-8 md:p-10 bg-card/50 backdrop-blur-sm border-2 border-primary/20">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {t('overview.title')}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {t('overview.description')}
              </p>
              <Badge className="px-6 py-2 text-sm">
                {t('overview.subtitle')}
              </Badge>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('benefits.title')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              {t('benefits.subtitle')}
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <motion.div
                  key={benefit.key}
                  variants={itemVariants}
                >
                  <Card className="h-full p-6 md:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-t-primary">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index, type: 'spring', stiffness: 200 }}
                      className={`mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br ${benefit.color} text-white`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </motion.div>
                    
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {t(`benefits.items.${benefit.key}.title`)}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {t(`benefits.items.${benefit.key}.description`)}
                    </p>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('categories.title')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              {t('categories.subtitle')}
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {categories.map((category, index) => {
              const IconComponent = category.icon
              return (
                <motion.div
                  key={category.key}
                  variants={itemVariants}
                >
                  <Card className="h-full p-6 text-center hover:shadow-lg transition-shadow duration-300">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {t(`categories.${category.key}`)}
                    </h3>
                  </Card>
                </motion.div>
              )
            })}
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
                </Link>
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

