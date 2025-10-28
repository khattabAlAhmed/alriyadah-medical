'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'

type TOCItem = {
  id: string
  text: string
  level: number
}

type TableOfContentsProps = {
  content: string
}

export default function TableOfContents({ content }: TableOfContentsProps) {
  const t = useTranslations('BlogPage')
  const [toc, setToc] = useState<TOCItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    // Parse content and extract headings
    const tempDiv = document.createElement('div')
    tempDiv.innerHTML = content
    
    const headings = tempDiv.querySelectorAll('h2, h3')
    const tocItems: TOCItem[] = []

    headings.forEach((heading, index) => {
      const level = parseInt(heading.tagName.substring(1))
      const text = heading.textContent || ''
      const id = heading.id || `heading-${index}`
      
      // Set ID if not already set
      if (!heading.id) {
        heading.id = id
      }

      tocItems.push({ id, text, level })
    })

    setToc(tocItems)
  }, [content])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-80px 0px -80% 0px' }
    )

    toc.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      toc.forEach(({ id }) => {
        const element = document.getElementById(id)
        if (element) {
          observer.unobserve(element)
        }
      })
    }
  }, [toc])

  const handleClick = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      })
    }
  }

  if (toc.length === 0) return null

  return (
    <aside className="sticky top-24 self-start">
      <div className="border border-border rounded-lg p-6 bg-card">
        <h4 className="font-semibold text-lg mb-4 text-foreground">
          {t('toc')}
        </h4>
        <nav>
          <ul className="space-y-2">
            {toc.map((item) => (
              <li
                key={item.id}
                style={{ paddingLeft: `${(item.level - 2) * 1}rem` }}
              >
                <button
                  onClick={() => handleClick(item.id)}
                  className={cn(
                    'text-start text-sm hover:text-primary transition-colors w-full',
                    activeId === item.id
                      ? 'text-primary font-medium'
                      : 'text-muted-foreground'
                  )}
                >
                  {item.text}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  )
}

