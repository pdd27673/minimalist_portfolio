import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { portfolioData } from '@/lib/data'

export function AboutSection() {
  const { skills, education } = portfolioData
  const rows = [
    ...skills.map(({ group, items }) => ({ term: group, detail: items.join(', ') })),
    { term: 'Education', detail: `${education.degree}, ${education.institution}, ${education.dateRange}` },
  ]
  return (
    <Reveal as="section" id="about" className="scroll-mt-8 space-y-4 py-8">
      <SectionHeading title="Toolbox" />
      <dl className="space-y-3">
        {rows.map(({ term, detail }) => (
          <div key={term} className="grid gap-x-8 text-[15px] leading-relaxed sm:grid-cols-[9.5rem_1fr]">
            <dt className="text-muted-foreground">{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}
