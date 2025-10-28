import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import PostContent from './PostContent'
import { getPostBySlug, getRelatedPosts, mockAuthors } from '@/lib/mock-blog-data'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  const title = locale === 'ar' 
    ? (post.seoTitle_ar || post.title_ar || 'Blog Post')
    : (post.seoTitle_en || post.title_en || 'Blog Post')
  
  const description = locale === 'ar'
    ? (post.seoDescription_ar || post.excerpt_ar || '')
    : (post.seoDescription_en || post.excerpt_en || '')

  return {
    title,
    description,
    keywords: post.seoKeywords,
    openGraph: {
      title,
      description,
      type: 'article',
      locale: locale === 'ar' ? 'ar_YE' : 'en_US',
      publishedTime: post.publishedAt || undefined,
      authors: post.author ? [post.author.name] : undefined,
      images: post.featuredImage ? [post.featuredImage] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: post.featuredImage ? [post.featuredImage] : undefined,
    },
    alternates: {
      canonical: `/blog/${slug}`,
      languages: {
        ...(post.isArabic && { 'ar': `/ar/blog/${slug}` }),
        ...(post.isEnglish && { 'en': `/en/blog/${slug}` }),
      },
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Check if post is available in current locale
  if (locale === 'ar' && !post.isArabic) {
    notFound()
  }
  if (locale === 'en' && !post.isEnglish) {
    notFound()
  }

  // Get author details
  const author = post.authorId 
    ? mockAuthors.find(a => a.id === post.authorId) || post.author
    : post.author

  // Get related posts
  const relatedPosts = getRelatedPosts(
    post.id,
    post.categories?.[0]?.id,
    3
  )

  return (
    <PostContent
      post={post}
      author={author}
      relatedPosts={relatedPosts}
    />
  )
}

