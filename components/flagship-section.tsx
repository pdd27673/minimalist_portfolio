import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { RaceDecision } from '@/components/race-decision'
import { Reveal } from '@/components/reveal'
import { portfolioData } from '@/lib/data'

export function FlagshipSection() {
  const { flagship } = portfolioData
  return (
    <Reveal as="section" id="flagship" className="scroll-mt-8 py-8">
      <div className="space-y-6 rounded-xl border border-border bg-card p-5 sm:p-8">
        <div className="space-y-3">
          <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{flagship.title}</h2>
          <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">{flagship.summary}</p>
        </div>

        <RaceDecision />

        <div className="space-y-3">
          <dl className="grid grid-cols-3 gap-4">
            {flagship.stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-xs leading-snug text-muted-foreground sm:text-sm">{label}</dt>
                <dd className="text-xl font-medium tabular-nums sm:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-muted-foreground">{flagship.statsPeriod}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-5">
          <Link
            href={flagship.href}
            className="inline-flex items-center gap-1.5 py-1 text-[15px] font-medium text-accent hover:underline"
          >
            Read how it works
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <p className="text-sm text-muted-foreground">{flagship.technologies.join(' · ')}</p>
        </div>
      </div>
    </Reveal>
  )
}
