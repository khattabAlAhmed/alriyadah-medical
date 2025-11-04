'use client'

import { useState, useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const HeroSection = () => {
  const t = useTranslations('HeroSection')
  const params = useParams()
  const locale = params.locale as string
  const isRTL = locale === 'ar'
  
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const slides = [
    {
      id: 'slide1',
      link: '/about-us'
    },
    {
      id: 'slide2',
      link: '/services'
    },
    {
      id: 'slide3',
      link: '/contact'
    }
  ]

  useEffect(() => {
    // Auto-slide every 5 seconds
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [slides.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    intervalRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
  }

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % slides.length)
  }

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length)
  }

  const slideVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      y: direction > 0 ? 50 : -50,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      y: 0,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      opacity: 0,
      y: direction < 0 ? 50 : -50,
      scale: 0.95
    })
  }

  return (
    <section className="relative w-full h-[90vh] min-h-[600px] overflow-hidden">
      {/* Background Image Fallback */}
      <div className="absolute inset-0 z-0 bg-linear-to-br from-primary/20 via-background to-background">
        {/* Pattern overlay for visual interest */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '20px 20px'
          }} />
        </div>
      </div>

      {/* Video Background - optional, will fade in when loaded */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000 z-10"
        autoPlay
        muted
        loop
        playsInline
        onLoadedData={() => setIsVideoLoaded(true)}
        style={{ opacity: isVideoLoaded ? 0.3 : 0 }}
      >
        <source src="/assets/videos/hero-video.mp4" type="video/mp4" />
        <source src="/assets/videos/hero-video.webm" type="video/webm" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-background/80 via-background/60 to-background/80 z-20" />

      {/* Content */}
      <div className="relative z-30 h-full flex items-center justify-center px-4 sm:px-6 lg:px-36">
        <div className="w-full max-w-4xl text-center">
          {/* Fixed height container to prevent layout shifts */}
          <div className="min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={currentSlide}>
              {slides.map((slide, index) => (
                index === currentSlide && (
                  <motion.div
                    key={slide.id}
                    custom={currentSlide}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      duration: 0.5,
                      ease: 'easeInOut'
                    }}
                    className="flex flex-col items-center gap-6"
                  >
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight"
                    >
                      {t(`${slide.id}.title`)}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
                    >
                      {t(`${slide.id}.description`)}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                    >
                      <Button asChild size="lg" className="mt-4">
                        <Link href={slide.link}>
                          {t(`${slide.id}.cta`)}
                        </Link>
                      </Button>
                    </motion.div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4 mt-auto">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              className="rounded-full hover:bg-accent"
              aria-label="Previous slide"
            >
              {isRTL ? (
                <ChevronRight className="w-6 h-6" />
              ) : (
                <ChevronLeft className="w-6 h-6" />
              )}
            </Button>

            {/* Slide Indicators */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-8 bg-primary'
                      : 'bg-muted-foreground/50 hover:bg-muted-foreground'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              className="rounded-full hover:bg-accent"
              aria-label="Next slide"
            >
              {isRTL ? (
                <ChevronLeft className="w-6 h-6" />
              ) : (
                <ChevronRight className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Bottom Gradient Edge Cover */}
      {/* <div className="absolute bottom-0 left-0 right-0 h-10 bg-linear-to-t from-background via-background/80 to-transparent pointer-events-none z-19" /> */}
    </section>
  )
}

export default HeroSection
