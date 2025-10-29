# Sitemap and Google Console Implementation

## Summary

This document outlines the implementation of sitemap generation and Google Search Console verification for the Al-Riyadah Next.js application.

## Files Created/Modified

### 1. `src/app/sitemap.ts` (NEW)
- Dynamic sitemap generator following Next.js 16 conventions
- Handles bilingual structure (Arabic/English) with proper alternates
- Includes all static pages, service sub-pages, and blog posts
- Excludes auth pages and dashboard from indexing

### 2. `src/app/robots.ts` (NEW)
- Defines robots.txt rules for search engine crawlers
- Disallows indexing of auth and dashboard pages
- References the sitemap location

### 3. `src/app/[locale]/layout.tsx` (MODIFIED)
- Added Google Search Console verification meta tag
- Line 78: `<meta name="google-site-verification" content="c92756e2c4f158d9" />`

### 4. `public/googlec92756e2c4f158d9.html` (NEW)
- Google Search Console verification file

## Sitemap Structure

The sitemap includes:

### Static Pages (Both Locales)
- Home page (`/`, `/ar`, `/en`) - Priority: 1.0
- About Us (`/about-us`, `/ar/about-us`, `/en/about-us`) - Priority: 0.8
- Contact (`/contact`, `/ar/contact`, `/en/contact`) - Priority: 0.8
- Services list (`/services`, `/ar/services`, `/en/services`) - Priority: 0.7
- Blog list (`/blog`, `/ar/blog`, `/en/blog`) - Priority: 0.6

### Service Sub-Pages (Both Locales)
Each service page has both Arabic and English versions with language alternates:
- Design and Construction
- Evaluation and Consultations
- Furnishing and Preparation
- Management and Operation
- Medical Supplies Provision

All service pages - Priority: 0.7

### Blog Posts (Dynamic)
- Posts with `isArabic: true` → `/ar/blog/[slug]`
- Posts with `isEnglish: true` → `/en/blog/[slug]`
- Posts with both → Language alternates included
- Uses `publishedAt` date as `lastModified`
- Priority: 0.6

### Excluded Pages
- Authentication pages (sign-in, sign-up, forgot-password, reset-password, confirm)
- Dashboard page
- API routes

## Features

1. **Bilingual Support**: All entries include language alternates when available in both languages
2. **Dynamic Blog Posts**: Automatically generates sitemap entries for all published blog posts from mock data
3. **SEO Optimization**: Appropriate priorities and change frequencies for different page types
4. **Google Verification**: Both HTML file and meta tag implemented

## Next Steps

1. Set the `NEXT_PUBLIC_SITE_URL` environment variable in production
2. Submit sitemap to Google Search Console: `https://yourdomain.com/sitemap.xml`
3. Verify ownership using the HTML file or meta tag (already implemented)
4. Monitor indexing status in Google Search Console

## Access

- Sitemap: `https://yourdomain.com/sitemap.xml`
- Robots: `https://yourdomain.com/robots.txt`
- Verification: `https://yourdomain.com/googlec92756e2c4f158d9.html`

