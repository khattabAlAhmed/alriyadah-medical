'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import BlogHeroSection from '@/components/sections/BlogHeroSection'
import BlogPostCard from '@/components/sections/BlogPostCard'

type Category = {
  id: number
  slug: string
  name_ar: string
  name_en: string
  description_ar: string | null
  description_en: string | null
  order: number
}

type Post = {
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

type BlogContentProps = {
  posts: Post[]
  categories: Category[]
}

export default function BlogContent({ posts, categories }: BlogContentProps) {
  const t = useTranslations('BlogPage')
  const locale = useLocale()
  const isArabic = locale === 'ar'
  const [activeTab, setActiveTab] = useState('all')

  // Filter posts by category
  const getPostsByCategory = (categoryId: number | null) => {
    if (categoryId === null) return posts // All posts
    return posts.filter(post => 
      post.categories?.some(cat => cat.id === categoryId)
    )
  }

  // Get active posts
  const getActivePosts = () => {
    if (activeTab === 'all') return posts
    const category = categories.find(cat => cat.slug === activeTab)
    return category ? getPostsByCategory(category.id) : posts
  }

  return (
    <>
      <BlogHeroSection />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Tabs */}
        <div className="flex flex-row items-center justify-start gap-2 mb-8 overflow-x-auto no-visible-scrollbar pb-4">
          <button
            onClick={() => setActiveTab('all')}
            className={cn(
              "relative px-6 py-3 rounded-full text-sm font-medium transition-colors",
              activeTab === 'all'
                ? "bg-primary text-primary-foreground"
                : "hover:bg-muted text-muted-foreground"
            )}
          >
            {t('allPosts')}
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.slug)}
              className={cn(
                "relative px-6 py-3 rounded-full text-sm font-medium transition-colors whitespace-nowrap",
                activeTab === category.slug
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground"
              )}
            >
              {isArabic ? category.name_ar : category.name_en}
            </button>
          ))}
        </div>

        {/* Tab Content with Animation */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <PostsGrid posts={getActivePosts()} />
        </motion.div>
      </div>
    </>
  )
}

function PostsGrid({ posts }: { posts: Post[] }) {
  const t = useTranslations('BlogPage')
  
  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-muted-foreground">{t('noPosts')}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map(post => (
        <BlogPostCard key={post.id} post={post} />
      ))}
    </div>
  )
}

