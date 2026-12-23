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
    <section id="top" className="space-y-8 pb-12 pt-4 sm:pt-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-medium tracking-tight">{personal.name}</h1>
          <p className="text-[15px] text-muted-foreground">
            {personal.role} · {personal.location}
          </p>
        </div>
        <ThemeToggle />
      </div>

      <div className="space-y-4">
        <p className="max-w-[24ch] text-balance text-3xl font-medium leading-[1.12] tracking-tight sm:max-w-none sm:text-[2.6rem]">
          {personal.headline}
        </p>
        <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          {personal.intro}
        </p>
      </div>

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
            <dt className="text-sm leading-snug text-muted-foreground">{label}</dt>
            <dd className="text-2xl font-medium tabular-nums tracking-tight">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
