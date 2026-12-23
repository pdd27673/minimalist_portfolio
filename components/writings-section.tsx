import Link from 'next/link'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { portfolioData } from '@/lib/data'

export function WritingsSection() {
  return (
    <Reveal as="section" id="writings" className="scroll-mt-8 space-y-4 py-8">
      <SectionHeading title="Writing" />
      <ul className="divide-y divide-border">
        {portfolioData.writings.map(({ title, date, url }) => (
          <li key={url}>
            <Link
              href={url}
              className="flex flex-col gap-x-6 py-3 transition-colors hover:text-accent sm:flex-row sm:items-baseline sm:justify-between"
            >
              <span className="text-[15px] font-medium">{title}</span>
              <span className="shrink-0 text-sm text-muted-foreground">{date}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
