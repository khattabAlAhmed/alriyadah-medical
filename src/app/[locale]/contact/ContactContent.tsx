'use client'

import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle2,
  Building2,
  MessageSquare,
  ChevronDown,
  ExternalLink
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
import WorldMap from '@/components/ui/world-map'
import { toast } from 'sonner'

interface ContactItem {
  label: string
  value: string
  href?: string
  detail?: string
  isNote?: boolean
}

interface ContactInfo {
  icon: React.ComponentType<{ className?: string }>
  title: string
  items: ContactItem[]
}

const ContactContent = () => {
  const t = useTranslations('ContactPage')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })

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

  // Map dots for Yemen locations
  const mapDots = [
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Sana'a
      end: { lat: 12.8797, lng: 45.0369 }, // Aden
    },
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Sana'a
      end: { lat: 24.7136, lng: 46.6753 }, // Riyadh
    },
    {
      start: { lat: 15.5527, lng: 48.5164 }, // Sana'a
      end: { lat: 25.2048, lng: 55.2708 }, // Dubai
    },
  ]

  const contactInfo: ContactInfo[] = [
    {
      icon: MapPin,
      title: t('contactInfo.locations.title'),
      items: [
        // {
        //   label: t('contactInfo.locations.sanaa.city'),
        //   value: t('contactInfo.locations.sanaa.address'),
        //   detail: t('contactInfo.locations.sanaa.landmark')
        // },
        {
          label: t('contactInfo.locations.aden.city'),
          value: t('contactInfo.locations.aden.address'),
          detail: t('contactInfo.locations.aden.landmark')
        }
      ]
    },
    {
      icon: Phone,
      title: t('contactInfo.phones.title'),
      items: [
        {
          label: t('contactInfo.phones.office'),
          value: t('contactInfo.phones.numbers.main'),
          href: 'tel:+96702851166'
        },
        {
          label: t('contactInfo.phones.mobile'),
          value: `${t('contactInfo.phones.numbers.mobile1')} / ${t('contactInfo.phones.numbers.mobile2')}`,
          href: 'tel:+967780000453'
        }
      ]
    },
    {
      icon: Mail,
      title: t('contactInfo.email.title'),
      items: [
        {
          label: 'General',
          value: t('contactInfo.email.general'),
          href: `mailto:${t('contactInfo.email.general')}`
        },
        {
          label: 'Support',
          value: t('contactInfo.email.support'),
          href: `mailto:${t('contactInfo.email.support')}`
        },
        {
          label: 'Careers',
          value: t('contactInfo.email.careers'),
          href: `mailto:${t('contactInfo.email.careers')}`
        }
      ]
    },
    {
      icon: Clock,
      title: t('contactInfo.hours.title'),
      items: [
        {
          label: t('contactInfo.hours.weekdays'),
          value: t('contactInfo.hours.weekdaysTime')
        },
        {
          label: t('contactInfo.hours.friday'),
          value: t('contactInfo.hours.fridayTime')
        },
        {
          label: '',
          value: t('contactInfo.hours.note'),
          isNote: true
        }
      ]
    }
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    toast.success(t('contactForm.success'))
    setIsSubmitting(false)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    })
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const faqQuestions = ['q1', 'q2', 'q3', 'q4', 'q5']

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-primary/5 via-background to-secondary/5 py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Badge variant="secondary" className="mb-6 px-6 py-2 text-sm">
              <MessageSquare className="w-4 h-4 mr-2" />
              {t('hero.subtitle')}
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6">
              {t('hero.title')}
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              {t('hero.description')}
            </p>

            <div className="w-32 h-1.5 bg-primary mx-auto rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('contactInfo.title')}
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              {t('contactInfo.subtitle')}
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.header>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          >
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon
              return (
                <motion.article
                  key={info.title}
                  variants={itemVariants}
                >
                  <Card className="h-full p-6 md:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-primary">
                    <div className="flex justify-center mb-4">
                      <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-7 h-7 text-primary" />
                      </div>
                    </div>
                    
                    <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4 text-center">
                      {info.title}
                    </h3>
                    
                    <div className="space-y-3">
                      {info.items.map((item, idx) => (
                        <div key={idx} className="text-center">
                          {item.label && (
                            <div className="text-xs text-muted-foreground mb-1">
                              {item.label}
                            </div>
                          )}
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-sm text-foreground hover:text-primary transition-colors block"
                              dir="ltr"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <div className={`text-sm ${item.isNote ? 'text-primary font-medium' : 'text-foreground'}`}>
                              {item.value}
                            </div>
                          )}
                          {item.detail && (
                            <div className="text-xs text-muted-foreground mt-1">
                              {item.detail}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.header
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                {t('contactForm.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t('contactForm.subtitle')}
              </p>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </motion.header>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 md:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">{t('contactForm.fields.firstName.label')}</Label>
                      <Input
                        id="firstName"
                        placeholder={t('contactForm.fields.firstName.placeholder')}
                        value={formData.firstName}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">{t('contactForm.fields.lastName.label')}</Label>
                      <Input
                        id="lastName"
                        placeholder={t('contactForm.fields.lastName.placeholder')}
                        value={formData.lastName}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('contactForm.fields.email.label')}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t('contactForm.fields.email.placeholder')}
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">{t('contactForm.fields.phone.label')}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder={t('contactForm.fields.phone.placeholder')}
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">{t('contactForm.fields.company.label')}</Label>
                    <Input
                      id="company"
                      placeholder={t('contactForm.fields.company.placeholder')}
                      value={formData.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">{t('contactForm.fields.subject.label')}</Label>
                    <Select value={formData.subject} onValueChange={(value) => handleChange('subject', value)}>
                      <SelectTrigger id="subject">
                        <SelectValue placeholder={t('contactForm.fields.subject.placeholder')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">{t('contactForm.fields.subject.options.general')}</SelectItem>
                        <SelectItem value="partnership">{t('contactForm.fields.subject.options.partnership')}</SelectItem>
                        <SelectItem value="services">{t('contactForm.fields.subject.options.services')}</SelectItem>
                        <SelectItem value="support">{t('contactForm.fields.subject.options.support')}</SelectItem>
                        <SelectItem value="careers">{t('contactForm.fields.subject.options.careers')}</SelectItem>
                        <SelectItem value="other">{t('contactForm.fields.subject.options.other')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">{t('contactForm.fields.message.label')}</Label>
                    <Textarea
                      id="message"
                      placeholder={t('contactForm.fields.message.placeholder')}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      rows={6}
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full md:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        {t('contactForm.sending')}
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        {t('contactForm.submit')}
                      </>
                    )}
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('map.title')}
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              {t('map.subtitle')}
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-border"
          >
            <div className="absolute inset-0 bg-background">
              <WorldMap dots={mapDots} lineColor="#00a48b" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
          >
            {/* <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{t('contactInfo.locations.sanaa.city')}</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {t('contactInfo.locations.sanaa.address')}
                    <br />
                    <span className="text-xs">{t('contactInfo.locations.sanaa.landmark')}</span>
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a 
                      href="https://maps.google.com/?q=15.5527,48.5164" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {t('map.viewOnMaps')}
                    </a>
                  </Button>
                </div>
              </div>
            </Card> */}

            <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{t('contactInfo.locations.aden.city')}</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {t('contactInfo.locations.aden.address')}
                    <br />
                    <span className="text-xs">{t('contactInfo.locations.aden.landmark')}</span>
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a 
                      href="https://maps.google.com/?q=12.8797,45.0369" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {t('map.viewOnMaps')}
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.header
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                {t('faq.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t('faq.subtitle')}
              </p>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
            </motion.header>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-6 md:p-8">
                <Accordion type="single" collapsible className="w-full">
                  {faqQuestions.map((q, index) => (
                    <AccordionItem key={q} value={q}>
                      <AccordionTrigger className="text-left text-base md:text-lg font-semibold hover:text-primary">
                        {t(`faq.questions.${q}.question`)}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {t(`faq.questions.${q}.answer`)}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-linear-to-br from-primary/10 via-secondary/5 to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="p-10 md:p-16 border-2 border-primary/20">
              <Building2 className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
                {t('cta.title')}
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                {t('cta.description')}
              </p>
              <Button size="lg" className="text-lg px-8 py-6" onClick={() => {
                document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })
              }}>
                <MessageSquare className="w-5 h-5 mr-2" />
                {t('cta.button')}
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    </main>
  )
}

export default ContactContent


