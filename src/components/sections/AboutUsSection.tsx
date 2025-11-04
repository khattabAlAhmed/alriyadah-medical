'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Building2, Target, Award } from 'lucide-react'
import { Card } from '@/components/ui/card'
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
