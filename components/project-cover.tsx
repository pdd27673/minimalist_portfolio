// Generated (no-asset) cover art per project. Each treatment is themed with the
// site's CSS variables (--accent, --card, --secondary, --border, --foreground,
// --muted-foreground) so it tracks light/dark automatically.

const WRAP = 'relative w-full overflow-hidden'

function TimeForTennisCover({ className }: { className: string }) {
  // Mirrors the live site's hero (faint grid + "Monitoring every 10 minutes" pill
  // + wordmark), recolored from the site's green to the portfolio's red accent.
  return (
    <div className={`${WRAP} ${className} bg-gradient-to-br from-secondary/60 to-card`}>
      <svg
        viewBox="0 0 300 120"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-muted-foreground"
        aria-hidden
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.18">
          {[38, 76, 114, 152, 190, 228, 266].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="120" />
          ))}
          {[30, 60, 90].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="300" y2={y} />
          ))}
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span className="flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[10px] font-medium text-accent">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Monitoring every 10 minutes
        </span>
        <span className="text-base font-semibold tracking-tight text-foreground">
          Time for <span className="text-accent">Tennis</span>
        </span>
      </div>
    </div>
  )
}

function SystemapCover({ className }: { className: string }) {
  // System-map motif: module nodes joined by import edges, one lit in accent as
  // the change under review, over a code → map → check caption.
  const nodes: [number, number][] = [[80, 44], [150, 40], [220, 46], [115, 78], [185, 80]]
  const edges: [number, number][] = [[0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [2, 4]]
  return (
    <div className={`${WRAP} ${className} bg-gradient-to-br from-secondary/60 to-card`}>
      <svg
        viewBox="0 0 300 120"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full text-muted-foreground"
        aria-hidden
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.35">
          {edges.map(([a, b]) => (
            <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
          ))}
        </g>
        {nodes.map(([x, y], i) => (
          <rect
            key={i}
            x={x - 14}
            y={y - 7}
            width="28"
            height="14"
            rx="3"
            fill={i === 4 ? 'var(--accent, #ee2a35)' : 'var(--card, #1c1c1c)'}
            stroke={i === 4 ? 'none' : 'currentColor'}
            strokeWidth="1"
          />
        ))}
      </svg>
      <span className="absolute bottom-2 right-3 rounded-sm border border-border bg-card px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">
        code → map → check
      </span>
    </div>
  )
}

export function ProjectCover({
  cover,
  className = 'h-24 border-b border-border',
}: {
  cover?: string
  className?: string
}) {
  switch (cover) {
    case 'time-for-tennis':
      return <TimeForTennisCover className={className} />
    case 'systemap':
      return <SystemapCover className={className} />
    default:
      return null
  }
}
