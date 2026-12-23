import { ArrowUpRight } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { portfolioData } from '@/lib/data'

export function HeroSection() {
  const { personal, proof } = portfolioData
  const links = [
    { label: 'Email', href: `mailto:${personal.email}` },
    { label: 'LinkedIn', href: personal.linkedin },
    { label: 'GitHub', href: personal.github },
  ]

  return (
    <section id="top" className="space-y-6 pb-8 pt-4 sm:pt-8">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">{personal.name}</h1>
          <ThemeToggle />
        </div>
        <p className="text-base text-muted-foreground sm:text-[17px]">
          {personal.role} · <span className="whitespace-nowrap">{personal.location}</span>
        </p>
      </div>

      <p className="max-w-[60ch] text-pretty text-[17px] leading-relaxed sm:text-lg sm:leading-relaxed">
        {personal.intro}
      </p>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
        <a
          href={personal.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-1.5 rounded-md bg-primary px-4 font-medium text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          Resume
          <ArrowUpRight aria-hidden className="h-4 w-4" />
        </a>
        {links.map(({ label, href }) => (
          <a key={label} href={href} className="link py-1.5">
            {label}
          </a>
        ))}
      </div>

      <dl className="grid gap-5 border-t border-border pt-6 sm:grid-cols-3 sm:gap-8">
        {proof.map(({ value, label }) => (
          <div key={value} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-balance text-sm leading-snug text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-medium tabular-nums tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
