'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

const RESPONSES = [
  {
    id: 'ok',
    code: '200',
    label: 'Payment started',
    verdict: 'The court is mine for about 15 minutes.',
    steps: ['Stripe returned a real payment intent', 'Pay for the court', 'Send a Telegram confirmation'],
  },
  {
    id: 'rejected',
    code: '4xx',
    label: 'Rejected',
    verdict: 'Nothing is held. Move on fast.',
    steps: ['The site refused the request', 'Skip the slow page check', 'Try the next court, time or venue'],
  },
  {
    id: 'unclear',
    code: '5xx',
    label: 'Server error',
    verdict: 'I might hold it. Check before doing anything else.',
    steps: ['The reply was lost, but the hold may exist', 'Open the account page in a real browser', 'Pay if a court is held, otherwise move on'],
  },
] as const

function Answer({ response }: { response: (typeof RESPONSES)[number] }) {
  return (
    <>
      <p className={cn('font-medium', response.id === 'unclear' && 'text-accent')}>{response.verdict}</p>
      <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
        {response.steps.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span aria-hidden className="font-mono text-foreground">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </>
  )
}

/** Lets a visitor pick the booking site's reply and see what the bot does next. */
export function RaceDecision() {
  const [selected, setSelected] = useState<(typeof RESPONSES)[number]['id']>('ok')
  const current = RESPONSES.find((r) => r.id === selected) ?? RESPONSES[0]

  return (
    <div className="rounded-lg border border-border bg-background p-4 sm:p-5">
      <p id="race-prompt" className="text-[15px] font-medium">
        It&apos;s 00:00. The bot asks for the court. What does the site reply?
      </p>
      <div role="group" aria-labelledby="race-prompt" className="mt-3 grid grid-cols-3 gap-2">
        {RESPONSES.map((r) => (
          <button
            key={r.id}
            type="button"
            aria-pressed={r.id === selected}
            onClick={() => setSelected(r.id)}
            className={cn(
              'rounded-md border px-2 py-2.5 text-left transition-colors sm:px-3',
              r.id === selected
                ? 'ring-1 ring-inset'
                : 'border-border hover:border-muted-foreground',
              r.id === selected &&
                (r.id === 'unclear'
                  ? 'border-accent bg-accent/10 ring-accent'
                  : 'border-foreground bg-foreground/5 ring-foreground'),
            )}
          >
            <span className="block font-mono text-sm font-medium">{r.code}</span>
            <span className="block text-xs leading-snug text-muted-foreground sm:text-sm">{r.label}</span>
          </button>
        ))}
      </div>
      {/* Hidden copies of every answer hold the box at the height of the tallest. */}
      <div className="mt-5 grid *:col-start-1 *:row-start-1">
        {RESPONSES.map((r) => (
          <div key={r.id} aria-hidden className="invisible">
            <Answer response={r} />
          </div>
        ))}
        <div aria-live="polite">
          <Answer response={current} />
        </div>
      </div>
    </div>
  )
}
