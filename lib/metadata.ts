import type { Metadata } from 'next'
import { portfolioData } from '@/lib/data'

/** Title, description, canonical URL and social card for one page. */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
}): Metadata {
  const images = [{ url: '/opengraph-image', width: 1200, height: 630, alt: portfolioData.personal.name }]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: portfolioData.personal.name, images },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
