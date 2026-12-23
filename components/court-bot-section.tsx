import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { RaceDecision } from '@/components/race-decision'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { portfolioData } from '@/lib/data'

/** Where the flagship came from. Kept quieter than the flagship above it. */
export function CourtBotSection() {
  const { courtBot } = portfolioData
  return (
    <Reveal as="section" id="court-bot" className="scroll-mt-8 space-y-5 py-8">
      <div className="space-y-2">
        <SectionHeading title={courtBot.heading} />
        <p className="max-w-[62ch] text-pretty text-[15px] leading-relaxed text-muted-foreground">{courtBot.origin}</p>
      </div>

      <div className="space-y-5 rounded-xl border border-border p-5 sm:p-6">
        <div className="space-y-2">
          <h3 className="text-lg font-medium leading-snug">{courtBot.title}</h3>
          <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">{courtBot.summary}</p>
        </div>

        <RaceDecision />

        <div className="space-y-3">
          <dl className="grid grid-cols-3 gap-4">
            {courtBot.stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-balance text-xs leading-snug text-muted-foreground">{label}</dt>
                <dd className="text-lg font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-muted-foreground">{courtBot.statsPeriod}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-4">
          <Link href={courtBot.href} className="link inline-flex items-center gap-1.5 py-1 text-[15px]">
            Read how the bot works
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <p className="text-sm text-muted-foreground">{courtBot.technologies.join(' · ')}</p>
        </div>
      </div>
    </Reveal>
  )
}
