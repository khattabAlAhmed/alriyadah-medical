'use client'

import { useTranslations } from 'next-intl'
import { SearchIcon } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function BlogHeroSection() {
  const t = useTranslations('BlogPage.hero')

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-background to-primary/5" />
      
      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-linear-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          {t('title')}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-4">
          {t('subtitle')}
        </p>
        <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          {t('description')}
        </p>
        
        {/* Search Bar */}
        <div className="max-w-xl mx-auto flex gap-2">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder={t('searchPlaceholder')}
              className="pl-10 h-12"
            />
          </div>
          <Button size="lg" className="h-12">
            {t('search')}
          </Button>
        </div>
      </div>
    </section>
  )
}

