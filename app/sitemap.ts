import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/data'

const paths = [
  '',
  '/winning-the-midnight-court-race',
  '/building-react-teams-app',
  '/on-starting-out',
  '/interests',
  '/colophon',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
