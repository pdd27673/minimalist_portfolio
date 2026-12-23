import { ArrowUpRight } from 'lucide-react'
import { ProjectWindow } from '@/components/projects-section'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { portfolioData } from '@/lib/data'

export function FlagshipSection() {
  const { flagship } = portfolioData
  return (
    <Reveal as="section" id="flagship" className="scroll-mt-8 py-8">
      <SectionHeading title="Flagship project" />
      {/* The title link stretches over the panel, as on the project cards. */}
      <div className="group relative mt-6">
        <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">
          <a
            href={flagship.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block after:absolute after:inset-0 focus-visible:outline-none"
          >
            {flagship.title}
          </a>
        </h3>
        <p className="mt-1 text-[15px] text-muted-foreground sm:text-base">{flagship.tagline}</p>
        <div className="mt-5">
          <ProjectWindow {...flagship} large />
        </div>
      </div>

      <p className="mt-7 max-w-[60ch] text-pretty text-[17px] leading-relaxed sm:text-lg sm:leading-relaxed">
        {flagship.summary}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
        <a
          href={flagship.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-1.5 rounded-md bg-accent px-5 font-medium text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Try to break it
          <ArrowUpRight aria-hidden className="h-4 w-4" />
        </a>
        <a href={flagship.github} target="_blank" rel="noopener noreferrer" className="link py-1.5">
          Code<span className="sr-only"> for {flagship.title}</span>
        </a>
        <a href={flagship.walkthrough} target="_blank" rel="noopener noreferrer" className="link py-1.5">
          How it works
        </a>
        <p className="text-sm text-muted-foreground sm:ml-auto">{flagship.technologies.join(' · ')}</p>
      </div>

      <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6 sm:gap-8">
        {flagship.stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-balance text-xs leading-snug text-muted-foreground sm:text-sm">{label}</dt>
            <dd className="text-lg font-medium tabular-nums tracking-tight sm:text-3xl">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-pretty text-xs text-muted-foreground sm:text-sm">{flagship.statsNote}</p>
    </Reveal>
  )
}
