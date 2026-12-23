import { SectionHeading } from '@/components/section-heading'
import { ProjectCover } from '@/components/project-cover'
import { Reveal } from '@/components/reveal'
import { portfolioData } from '@/lib/data'

export function ProjectsSection() {
  const { projects, moreProjects } = portfolioData
  return (
    <Reveal as="section" id="projects" className="scroll-mt-8 space-y-6 py-8">
      <SectionHeading title="Selected work" />
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
            <div aria-hidden>
              <ProjectCover cover={project.cover} className="h-28 border-b border-border" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h3 className="text-base font-medium">
                {project.title}
                {'note' in project && (
                  <span className="block text-sm font-normal text-muted-foreground">{project.note}</span>
                )}
              </h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{project.description}</p>
              <div className="mt-auto space-y-2 pt-2">
                <p className="text-sm text-muted-foreground">{project.technologies.join(' · ')}</p>
                <div className="flex gap-5 text-[15px]">
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="link py-1">
                    Visit<span className="sr-only"> {project.title}</span>
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="link py-1">
                    {'note' in project ? 'My pull requests' : 'Code'}
                    <span className="sr-only"> for {project.title}</span>
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {moreProjects.map(({ title, description, url }) => (
          <li key={title} className="grid gap-x-8 py-3 text-[15px] sm:grid-cols-[11rem_1fr]">
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="link -my-0.5 w-fit py-0.5">{title}</a>
            ) : (
              <span>{title}</span>
            )}
            <span className="text-muted-foreground first-letter:uppercase">{description}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
