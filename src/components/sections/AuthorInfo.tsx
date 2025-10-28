'use client'

import Image from 'next/image'
import { useLocale } from 'next-intl'
import { FacebookIcon, TwitterIcon, LinkedinIcon, MailIcon } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

type AuthorInfoProps = {
  author: {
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
}

export default function AuthorInfo({ author }: AuthorInfoProps) {
  const locale = useLocale()
  const isArabic = locale === 'ar'

  const title = isArabic ? author.title_ar : author.title_en
  const bio = isArabic ? author.bio_ar : author.bio_en

  return (
    <Card className="mt-12">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Avatar */}
          {author.avatar && (
            <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0">
              <Image
                src={author.avatar}
                alt={author.name}
                fill
                className="object-cover"
              />
            </div>
          )}

          {/* Info */}
          <div className="flex-1">
            <h3 className="text-2xl font-semibold mb-1">{author.name}</h3>
            {title && (
              <p className="text-primary font-medium mb-3">{title}</p>
            )}
            {bio && (
              <p className="text-muted-foreground mb-4">{bio}</p>
            )}

            {/* Social Links */}
            {author.socialLinks && (
              <div className="flex gap-3">
                {author.socialLinks.facebook && (
                  <a
                    href={author.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Facebook"
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                )}
                {author.socialLinks.twitter && (
                  <a
                    href={author.socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Twitter"
                  >
                    <TwitterIcon className="w-5 h-5" />
                  </a>
                )}
                {author.socialLinks.linkedin && (
                  <a
                    href={author.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-5 h-5" />
                  </a>
                )}
                {author.socialLinks.email && (
                  <a
                    href={`mailto:${author.socialLinks.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Email"
                  >
                    <MailIcon className="w-5 h-5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

