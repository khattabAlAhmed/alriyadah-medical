'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { 
  Package, 
  Building2, 
  Layout, 
  ClipboardCheck, 
  Hammer 
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { BackgroundRippleEffect } from '@/components/ui/background-ripple-effect'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

const ServicesSection = () => {
  const t = useTranslations('ServicesSection')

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  const services = [
    {
      icon: Hammer,
      key: 'design',
      gradient: 'bg-linear-to-br from-green-500 to-emerald-600',
      route: 'design-and-construction'
    },
    {
      icon: ClipboardCheck,
      key: 'evaluation',
      gradient: 'bg-linear-to-br from-orange-500 to-red-600',
      route: 'evaluation-and-consultations'
    },
    {
      icon: Layout,
      key: 'furnishing',
      gradient: 'bg-linear-to-br from-purple-500 to-pink-600',
      route: 'furnishing-and-preparation'
    },
    {
      icon: Building2,
      key: 'management',
      gradient: 'bg-linear-to-br from-blue-500 to-cyan-600',
      route: 'management-and-operation'
    },
    {
      icon: Package,
      key: 'medicalSupplies',
      gradient: 'bg-linear-to-br from-emerald-500 to-teal-600',
      route: 'medical-supplies-provision'
    }
  ]

  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-muted/30 overflow-hidden">
      {/* Background Ripple Effect */}
      <BackgroundRippleEffect rows={8} cols={27} cellSize={56} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-36 relative z-10">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4"
          >
            {t('title')}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground"
          >
            {t('subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-24 h-1 bg-primary mx-auto rounded-full"
          />
        </motion.header>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.article
                key={service.key}
                variants={itemVariants}
                className="group h-full"
              >
                <Card className="h-full p-6 md:p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-2 hover:border-primary/20 bg-card">
                  {/* Icon Container with Gradient */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      delay: 0.1 * index, 
                      type: 'spring', 
                      stiffness: 200,
                      damping: 20
                    }}
                    className={`mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl ${service.gradient} text-white shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}
                  >
                    <IconComponent className="w-8 h-8" />
                  </motion.div>

                  {/* Service Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {t(`services.${service.key}.title`)}
                  </h3>

                  {/* Service Description */}
                  <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-4">
                    {t(`services.${service.key}.description`)}
                  </p>

                  {/* Read More Button */}
                  <Button asChild variant="outline" size="sm" className="group-hover:border-primary group-hover:text-primary transition-colors mt-auto">
                    <Link href={`/services/${service.route}`}>
                      {t('readMore')} →
                    </Link>
                  </Button>

                  {/* Hover Effect Indicator */}
                  <div className="mt-4 h-1 bg-primary/0 group-hover:bg-primary/30 transition-all duration-300 rounded-full" />
                </Card>
              </motion.article>
            )
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 md:mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base text-muted-foreground">
            <motion.span 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-semibold">Premium Quality</span>
            </motion.span>
            <motion.span 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-semibold">Expert Team</span>
            </motion.span>
            <motion.span 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-semibold">24/7 Support</span>
            </motion.span>
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </section>
  )
}

export default ServicesSection
