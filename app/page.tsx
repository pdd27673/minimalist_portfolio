import Link from 'next/link'
import { HeroSection } from '@/components/hero-section'
import { FlagshipSection } from '@/components/flagship-section'
import { CourtBotSection } from '@/components/court-bot-section'
import { ExperienceSection } from '@/components/experience-section'
import { ProjectsSection } from '@/components/projects-section'
import { WritingsSection } from '@/components/writings-section'
import { AboutSection } from '@/components/about-section'
import { portfolioData, siteUrl } from '@/lib/data'
import { pageMetadata } from '@/lib/metadata'

const { personal } = portfolioData

export const metadata = pageMetadata({
  title: `${personal.name} | Software Engineer, London`,
  description: personal.headline,
  path: '/',
})

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personal.name,
  url: siteUrl,
  jobTitle: 'Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Goldman Sachs' },
  sameAs: [personal.linkedin, personal.github],
}

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />
      <FlagshipSection />
      <CourtBotSection />
      <ExperienceSection />
      <ProjectsSection />
      <WritingsSection />
      <AboutSection />
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {personal.name}</p>
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/interests" className="link py-1">Interests</Link>
          <Link href="/colophon" className="link py-1">Colophon</Link>
        </nav>
      </footer>
    </main>
  )
}
