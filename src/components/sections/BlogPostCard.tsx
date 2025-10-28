'use client'

import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { useTranslations, useLocale } from 'next-intl'
import { CalendarIcon, UserIcon, ClockIcon, EyeIcon } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type BlogPostCardProps = {
  post: {
    id: number
    slug: string
    title_ar: string | null
    title_en: string | null
    excerpt_ar: string | null
    excerpt_en: string | null
    featuredImage: string | null
    publishedAt: string | null
    views: number
    readingTime?: number
    author?: {
      name: string
      avatar: string | null
    }
    categories?: Array<{
      id: number
      name_ar: string
      name_en: string
      slug: string
    }>
  }
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const t = useTranslations('BlogPage')
  const locale = useLocale()
  const isArabic = locale === 'ar'

  const title = isArabic ? post.title_ar : post.title_en
  const excerpt = isArabic ? post.excerpt_ar : post.excerpt_en
  const categoryName = post.categories?.[0] 
    ? (isArabic ? post.categories[0].name_ar : post.categories[0].name_en)
    : null

  const formatDate = (dateString: string | null) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  }

  return (
    <Card className="group h-full flex flex-col overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/50">
      {/* Featured Image */}
      {post.featuredImage && (
        <div className="relative w-full h-48 overflow-hidden">
          <Image
            src={post.featuredImage}
            alt={title || 'Blog post'}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {categoryName && (
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
              {categoryName}
            </Badge>
          )}
        </div>
      )}

      <CardHeader className="grow">
        <Link href={`/blog/${post.slug}`} className="group-hover:text-primary transition-colors">
          <h3 className="text-xl font-semibold line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>
        <p className="text-muted-foreground line-clamp-3 text-sm">
          {excerpt}
        </p>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {post.author && (
            <div className="flex items-center gap-1">
              <UserIcon className="w-4 h-4" />
              <span>{post.author.name}</span>
            </div>
          )}
          {post.publishedAt && (
            <div className="flex items-center gap-1">
              <CalendarIcon className="w-4 h-4" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
          )}
          {post.readingTime && (
            <div className="flex items-center gap-1">
              <ClockIcon className="w-4 h-4" />
              <span>{post.readingTime} {t('minutesRead')}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <EyeIcon className="w-4 h-4" />
            <span>{post.views}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Link href={`/blog/${post.slug}`} className="w-full">
          <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            {t('readMore')}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  )
}

