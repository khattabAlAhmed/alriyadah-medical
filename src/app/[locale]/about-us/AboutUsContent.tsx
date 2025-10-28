'use client'

import React from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { 
  Building2, 
  Target, 
  Award, 
  Users, 
  TrendingUp, 
  Shield, 
  CheckCircle2,
  Lightbulb,
  Heart,
  Stethoscope,
  ClipboardCheck,
  Wrench,
  GraduationCap,
  Hospital,
  Globe2,
  Landmark
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { WavyBackground } from '@/components/ui/wavy-background'
import { Link } from '@/i18n/navigation'

const AboutUsContent = () => {
  const t = useTranslations('AboutUsPage')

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

  const stats = [
    { value: t('stats.experience'), label: t('stats.experienceLabel'), icon: TrendingUp },
    { value: t('stats.projects'), label: t('stats.projectsLabel'), icon: Building2 },
    { value: t('stats.partners'), label: t('stats.partnersLabel'), icon: Users },
    { value: t('stats.team'), label: t('stats.teamLabel'), icon: Award }
  ]

  const whyChooseUsFeatures = [
    { key: 'qualitySystem', icon: CheckCircle2 },
    { key: 'safetyProcedures', icon: Shield },
    { key: 'standards', icon: Award },
    { key: 'experience', icon: TrendingUp },
    { key: 'qualified', icon: Users },
    { key: 'integrated', icon: Lightbulb },
    { key: 'certified', icon: GraduationCap }
  ]

  const excellenceFeatures = [
    { key: 'planning', icon: ClipboardCheck },
    { key: 'standards', icon: Award },
    { key: 'innovation', icon: Lightbulb },
    { key: 'efficiency', icon: TrendingUp }
  ]

  const sectors = [
    { key: 'medical', icon: Hospital },
    { key: 'organizations', icon: Globe2 },
    { key: 'government', icon: Landmark }
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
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
                {t('pageSubtitle')}
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
                {t('hero.title')}
              </h1>
              
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed">
                {t('hero.subtitle')}
              </p>

              <div className="w-32 h-1.5 bg-primary mx-auto rounded-full mb-12"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="p-8 md:p-10 lg:p-12 backdrop-blur-sm bg-card/95">
                <div className="space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
                  <p>{t('hero.description')}</p>
                  <p>{t('hero.foundedText')}</p>
                  <p>{t('hero.standardsText')}</p>
                </div>
              </Card>
            </motion.div>
          </div>
        </WavyBackground>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div key={stat.label} variants={itemVariants}>
                  <Card className="p-6 md:p-8 text-center hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-primary">
                    <IconComponent className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-4 text-primary" />
                    <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm md:text-base text-muted-foreground">
                      {stat.label}
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Vision, Mission & Values Section */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('visionMission.sectionTitle')}
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full p-8 md:p-10 border-l-4 border-l-primary hover:shadow-xl transition-shadow duration-300">
                <Target className="w-12 h-12 text-primary mb-6" />
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {t('visionMission.vision.title')}
                </h3>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  {t('visionMission.vision.description')}
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full p-8 md:p-10 border-l-4 border-l-secondary hover:shadow-xl transition-shadow duration-300">
                <Heart className="w-12 h-12 text-secondary mb-6" />
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {t('visionMission.mission.title')}
                </h3>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  {t('visionMission.mission.description')}
                </p>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="p-8 md:p-10 bg-gradient-to-br from-primary/5 to-secondary/5">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
                {t('visionMission.values.title')}
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="outline" className="px-6 py-3 text-base md:text-lg">
                  <Award className="w-5 h-5 mr-2" />
                  {t('visionMission.values.reliability')}
                </Badge>
                <Badge variant="outline" className="px-6 py-3 text-base md:text-lg">
                  <Shield className="w-5 h-5 mr-2" />
                  {t('visionMission.values.professionalism')}
                </Badge>
                <Badge variant="outline" className="px-6 py-3 text-base md:text-lg">
                  <Lightbulb className="w-5 h-5 mr-2" />
                  {t('visionMission.values.innovation')}
                </Badge>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('whyChooseUs.title')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              {t('whyChooseUs.subtitle')}
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {whyChooseUsFeatures.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <motion.article
                  key={feature.key}
                  variants={itemVariants}
                >
                  <Card className="h-full p-6 md:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index, type: 'spring', stiffness: 200 }}
                      className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary"
                    >
                      <IconComponent className="w-6 h-6" />
                    </motion.div>
                    
                    <h3 className="text-lg md:text-xl font-semibold text-foreground mb-3">
                      {t(`whyChooseUs.features.${feature.key}.title`)}
                    </h3>
                    
                    <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                      {t(`whyChooseUs.features.${feature.key}.description`)}
                    </p>
                  </Card>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                {t('team.title')}
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </div>

            <Card className="p-8 md:p-10 lg:p-12">
              <Users className="w-16 h-16 text-primary mx-auto mb-6" />
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-8 text-center">
                {t('team.description')}
              </p>

              <Separator className="my-8" />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['management', 'healthcare', 'development', 'consulting'].map((expertise) => (
                  <div key={expertise} className="text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <Stethoscope className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-sm md:text-base font-medium text-foreground">
                      {t(`team.expertise.${expertise}`)}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Excellence in Design Section */}
      <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('excellence.title')}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              {t('excellence.description')}
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto"
          >
            {excellenceFeatures.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <motion.article
                  key={feature.key}
                  variants={itemVariants}
                >
                  <Card className="h-full p-6 md:p-8 hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-primary">
                    <IconComponent className="w-10 h-10 text-primary mb-4" />
                    
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">
                      {t(`excellence.features.${feature.key}.title`)}
                    </h3>
                    
                    <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                      {t(`excellence.features.${feature.key}.description`)}
                    </p>
                  </Card>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Sectors We Serve Section */}
      <section className="py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('sectors.title')}
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto"
          >
            {sectors.map((sector, index) => {
              const IconComponent = sector.icon
              return (
                <motion.article
                  key={sector.key}
                  variants={itemVariants}
                >
                  <Card className="h-full p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-background to-muted/20">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 * index, type: 'spring', stiffness: 200 }}
                      className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary"
                    >
                      <IconComponent className="w-8 h-8" />
                    </motion.div>
                    
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-4">
                      {t(`sectors.${sector.key}.title`)}
                    </h3>
                    
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {t(`sectors.${sector.key}.description`)}
                    </p>
                  </Card>
                </motion.article>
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

export default AboutUsContent

