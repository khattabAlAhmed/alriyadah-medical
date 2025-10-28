'use client'

import { useTranslations, useLocale } from 'next-intl'
import BlogPostCard from './BlogPostCard'

type RelatedPostsProps = {
  posts: Array<{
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
  categoryName?: string
}

export default function RelatedPosts({ posts, categoryName }: RelatedPostsProps) {
  const t = useTranslations('BlogPage')
  const locale = useLocale()

  if (posts.length === 0) return null

  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold mb-8">
        {categoryName ? `${t('moreFrom')} ${categoryName}` : t('relatedPosts')}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(0, 3).map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}

