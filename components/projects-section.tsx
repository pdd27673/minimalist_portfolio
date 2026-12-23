import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { portfolioData, type Project } from '@/lib/data'
import { cn } from '@/lib/utils'

type ProjectWindowProps = Pick<Project, 'url' | 'image' | 'imageAlt'> & {
  /** Leave out for a neutral panel in the site's own colours. */
  tint?: string
  /** The flagship's panel: larger, with more of the app in view, and loaded first. */
  large?: boolean
}

/**
 * The app in a browser window, set in from the top left and cropped by the panel.
 * Put it in a `group` with a heading whose link covers the panel.
 */
export function ProjectWindow({ url, image, imageAlt, tint, large = false }: ProjectWindowProps) {
  return (
    <div
      className={cn(
        'relative aspect-[4/3] overflow-hidden rounded-3xl bg-border outline-offset-4 outline-accent group-has-[h3_a:focus-visible]:outline-2',
        large && 'aspect-[5/6] sm:aspect-[7/5]',
      )}
      style={{ backgroundColor: tint }}
    >
      <div
        className={cn(
          'absolute left-[11%] top-[12%] w-[128%] overflow-hidden rounded-tl-xl bg-card shadow-xl shadow-black/25 ring-1 ring-black/10 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-has-[h3_a:focus-visible]:-translate-y-1.5 motion-reduce:transition-none',
          large && 'left-[7%] top-[7%] w-[140%] shadow-2xl dark:shadow-black/60 dark:ring-white/15 sm:left-[6%] sm:top-[8%] sm:w-[97%]',
        )}
      >
        <div aria-hidden className="flex h-7 items-center gap-1.5 border-b border-border px-3">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 rounded bg-secondary px-2 py-0.5 text-[10px] leading-3.5 text-muted-foreground">
            {url.replace(/^https:\/\/|\/$/g, '')}
          </span>
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload={large}
            sizes={large ? '(min-width: 768px) 699px, (min-width: 640px) 90vw, 129vw' : '(min-width: 768px) 446px, (min-width: 640px) 60vw, 122vw'}
          />
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { title, note, description, technologies, url, github } = project
  return (
    <article>
      {/* The title link stretches over the panel, so the card has one main link. */}
      <div className="group relative">
        <ProjectWindow {...project} />
        <div className="mt-4 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-medium leading-snug">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="block after:absolute after:inset-0 focus-visible:outline-none"
              >
                {title}
              </a>
            </h3>
            <p className="text-[15px] text-muted-foreground">{technologies.join(' · ')}</p>
          </div>
          <ArrowUpRight
            aria-hidden
            strokeWidth={1.5}
            className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
          />
        </div>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      {(note || github) && (
        <p className="mt-2 flex flex-wrap items-center gap-x-3 text-sm">
          {note && <span>{note}</span>}
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="link py-1">
              {note ? 'My pull requests' : 'Code'}
              <span className="sr-only"> for {title}</span>
            </a>
          )}
        </p>
      )}
    </article>
  )
}

export function ProjectsSection() {
  const { projects, moreProjects } = portfolioData
  return (
    <Reveal as="section" id="projects" className="scroll-mt-8 space-y-6 py-8">
      <SectionHeading title="Selected work" />
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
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
