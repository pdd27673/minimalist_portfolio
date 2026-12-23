import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Flow diagram for the "Winning the Midnight Court Race" write-up. Plain HTML so
// the text stays readable on a phone: below `sm` the two branches stack as
// separate headed panels, so they read as alternatives and not as a sequence.

function Box({ title, detail, tone }: { title: string; detail?: string; tone?: 'accent' | 'outline' }) {
  return (
    <div
      className={cn(
        'rounded-lg border px-4 py-3 text-center',
        tone === 'accent'
          ? 'border-accent bg-accent text-accent-foreground'
          : tone === 'outline'
            ? 'border-accent bg-card'
            : 'border-border bg-card',
      )}
    >
      <p className="text-sm font-medium">{title}</p>
      {detail && <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">{detail}</p>}
    </div>
  )
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex h-8 items-center justify-center gap-2 font-mono text-xs text-muted-foreground">
      <span aria-hidden>↓</span>
      {label}
    </div>
  )
}

function Branch({ condition, children }: { condition: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-border p-4 sm:rounded-none sm:border-0 sm:p-0">
      <p className="mb-3 text-center text-sm font-medium sm:hidden">If {condition}</p>
      <div className="hidden sm:block">
        <Arrow label={condition} />
      </div>
      {children}
    </div>
  )
}

export function BookerArchitectureDiagram() {
  return (
    <figure className="my-8">
      <div className="mx-auto max-w-md">
        <Box title="6 PM: approval card" detail="Telegram: edit court, time and payment, then approve" />
        <Arrow />
        <Box title="Save tonight's plan to SQLite" detail="Survives a restart before midnight" />
        <Arrow />
        <Box title="00:00:00: the race starts" tone="accent" />
        <Arrow />
        <Box title="Work down the list" detail="Court, then time, then venue. The first win stops it" />
        <Arrow />
        <Box title="add_to_basket, then pay_init" detail="Only a Stripe PaymentIntent locks the slot, for about 15 minutes" />
      </div>
      <div className="sm:hidden">
        <Arrow />
      </div>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Branch condition="4xx">
          <Box title="Nothing is held" detail="Fail fast and skip the page scrape" />
          <Arrow />
          <Box title="Try the next candidate" detail="If none are left, alert me to book by hand" />
        </Branch>
        <p className="py-3 text-center text-sm text-muted-foreground sm:hidden">or</p>
        <Branch condition="5xx, or 200 with no PaymentIntent">
          <Box title="Something may be held" detail="Playwright opens /account and checks" tone="outline" />
          <Arrow />
          <Box title="Pay for what is held" detail="Then confirm on Telegram. If nothing is held, carry on" />
        </Branch>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted-foreground">
        One night, end to end. The split after <code>pay_init</code> is the whole reliability story.
      </figcaption>
    </figure>
  )
}
