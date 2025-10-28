'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { useTranslations, useLocale } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { CalendarIcon, UserIcon, ClockIcon, EyeIcon, ArrowLeftIcon, ArrowRightIcon, TagIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import TableOfContents from '@/components/sections/TableOfContents'
import AuthorInfo from '@/components/sections/AuthorInfo'
import RelatedPosts from '@/components/sections/RelatedPosts'

type PostContentProps = {
  post: {
    id: number
    slug: string
    title_ar: string | null
    title_en: string | null
    content_ar: string | null
    content_en: string | null
    featuredImage: string | null
    publishedAt: string | null
    views: number
    readingTime?: number
    categories?: Array<{
      id: number
      name_ar: string
      name_en: string
      slug: string
    }>
    tags?: Array<{
      id: number
      name_ar: string
      name_en: string
      slug: string
    }>
  }
  author?: {
    name: string
    title_ar: string | null
    title_en: string | null
    bio_ar: string | null
    bio_en: string | null
    avatar: string | null
    socialLinks?: {
      facebook?: string
      twitter?: string
      linkedin?: string
      email?: string
    }
  }
  relatedPosts: Array<{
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
  }>
}

export default function PostContent({ post, author, relatedPosts }: PostContentProps) {
  const t = useTranslations('BlogPage')
  const locale = useLocale()
  const isArabic = locale === 'ar'

  const title = isArabic ? post.title_ar : post.title_en
  const content = isArabic ? post.content_ar : post.content_en

  const formatDate = (dateString: string | null) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  }

  // Track view (client-side simulation)
  useEffect(() => {
    // In a real app, this would make an API call to increment views
    console.log(`Tracked view for post: ${post.slug}`)
  }, [post.slug])

  const BackIcon = isArabic ? ArrowRightIcon : ArrowLeftIcon

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-primary/10 via-background to-primary/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog">
            <Button variant="ghost" className="mb-6">
              <BackIcon className="w-4 h-4 mr-2" />
              {t('backToBlog')}
            </Button>
          </Link>

          {/* Categories */}
          {post.categories && post.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.categories.map(category => (
                <Badge key={category.id} variant="secondary">
                  {isArabic ? category.name_ar : category.name_en}
                </Badge>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 text-muted-foreground">
            {author && (
              <div className="flex items-center gap-2">
                <UserIcon className="w-5 h-5" />
                <span>{author.name}</span>
              </div>
            )}
            {post.publishedAt && (
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                <span>{formatDate(post.publishedAt)}</span>
              </div>
            )}
            {post.readingTime && (
              <div className="flex items-center gap-2">
                <ClockIcon className="w-5 h-5" />
                <span>{post.readingTime} {t('minutesRead')}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <EyeIcon className="w-5 h-5" />
              <span>{post.views} {t('views')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Article Content */}
          <article className="lg:col-span-8">
            {/* Featured Image */}
            {post.featuredImage && (
              <div className="relative w-full h-[400px] rounded-2xl overflow-hidden mb-8">
                <Image
                  src={post.featuredImage}
                  alt={title || 'Blog post image'}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Article Body */}
            <div 
              className="blog-content max-w-none"
              dangerouslySetInnerHTML={{ __html: content || '' }}
            />

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex items-center gap-2 flex-wrap">
                  <TagIcon className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">{t('tags')}:</span>
                  {post.tags.map(tag => (
                    <Badge key={tag.id} variant="outline">
                      {isArabic ? tag.name_ar : tag.name_en}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Author Info */}
            {author && <AuthorInfo author={author} />}
          </article>

          {/* Sidebar - Table of Contents */}
          <aside className="lg:col-span-4">
            {content && <TableOfContents content={content} />}
          </aside>
        </div>

        {/* Related Posts */}
        {relatedPosts && relatedPosts.length > 0 && (
          <>
            <Separator className="my-16" />
            <RelatedPosts 
              posts={relatedPosts}
              categoryName={post.categories?.[0] 
                ? (isArabic ? post.categories[0].name_ar : post.categories[0].name_en)
                : undefined
              }
            />
          </>
        )}
      </div>
    </div>
  )
}

