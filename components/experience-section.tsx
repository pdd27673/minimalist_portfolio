import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { portfolioData } from '@/lib/data'

export function ExperienceSection() {
  return (
    <Reveal as="section" id="experience" className="scroll-mt-8 space-y-6 py-8">
      <SectionHeading title="Experience" />
      <ol className="space-y-9">
        {portfolioData.experience.map((exp) => (
          <li key={`${exp.company}-${exp.dateRange}`} className="grid gap-x-8 gap-y-2 sm:grid-cols-[9.5rem_1fr]">
            <div className="text-sm leading-relaxed text-muted-foreground">
              <p>{exp.dateRange}</p>
              <p>{exp.location}</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-base font-medium">
                {exp.company}
                <span className="block text-[15px] font-normal text-muted-foreground">{exp.role}</span>
              </h3>
              <ul className="space-y-2">
                {exp.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-3 text-[15px] leading-relaxed">
                    <span aria-hidden className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}
