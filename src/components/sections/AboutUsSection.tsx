'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Building2, Target, Award, Download } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { WavyBackground } from '@/components/ui/wavy-background'

const AboutUsSection = () => {
  const t = useTranslations('AboutUsSection')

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

  const cards = [
    {
      icon: Building2,
      key: 'intro',
      className: 'border-l-4 border-l-primary'
    },
    {
      icon: Target,
      key: 'mission',
      className: 'border-l-4 border-l-secondary'
    },
    {
      icon: Award,
      key: 'approach',
      className: 'border-l-4 border-l-primary'
    }
  ]

  return (
    //it should be always dark mode
    <section className="relative dark overflow-hidden">
      <WavyBackground
        containerClassName="relative py-12 md:py-16 lg:py-24 min-h-[600px] md:min-h-[700px] lg:min-h-[800px] bg-background overflow-hidden"
        className="w-full max-w-7xl"
        colors={['#00a48b', '#38bdf8', '#818cf8']}
        waveWidth={50}
        blur={10}
        speed="slow"
        waveOpacity={0.5}
      >
      <div className="container mx-auto px-4 sm:px-6 lg:px-36">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            {t('title')}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.header>

        {/* Content Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {cards.map((card, index) => {
            const IconComponent = card.icon
            return (
              <motion.article
                key={card.key}
                variants={itemVariants}
                className="h-full"
              >
                <Card className={`h-full p-6 md:p-8 hover:shadow-lg transition-shadow duration-300 ${card.className}`}>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 * index, type: 'spring', stiffness: 200 }}
                    className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary"
                  >
                    <IconComponent className="w-6 h-6" />
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-4 sr-only">
                    {card.key}
                  </h3>
                  
                  <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                    {t(card.key)}
                  </p>
                </Card>
              </motion.article>
            )
          })}
        </motion.div>

        {/* Download Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 md:mt-16 mb-12 md:mb-16"
        >
          <Card className="overflow-hidden border-2 border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-all duration-300">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 p-6 md:p-8">
              {/* Profile Cover Image */}
              <div className="relative w-full md:w-48 lg:w-64 h-48 md:h-48 lg:h-64 rounded-lg overflow-hidden shadow-lg flex-shrink-0">
                <Image
                  src="/assets/images/placeholder-profile-cover.png"
                  alt={t('downloadProfile.title')}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 192px, 256px"
                />
              </div>

              {/* Download Info and Button */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {t('downloadProfile.title')}
                </h3>
                {t('downloadProfile.description') && (
                  <p className="text-sm md:text-base text-muted-foreground mb-4">
                    {t('downloadProfile.description')}
                  </p>
                )}
                <Button
                  asChild
                  size="lg"
                  className="w-full md:w-auto"
                >
                  <a
                    href="/assets/company_profile.pdf"
                    download
                    className="inline-flex items-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    {t('downloadProfile.buttonText')}
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Additional Visual Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 md:mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              15+ {t('yearsExperience') || 'Years of Experience'}
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              {t('internationalStandards') || 'International Standards'}
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              {t('strategicPartnerships') || 'Strategic Partnerships'}
            </span>
          </div>
        </motion.div>
      </div>
      </WavyBackground>
    </section>
  )
}

export default AboutUsSection
