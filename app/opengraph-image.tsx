import { ImageResponse } from 'next/og'
import { portfolioData } from '@/lib/data'

export const alt = 'Paul Doho, Software Engineer in London'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The renderer measures words without kerning but draws them with it, so the
// difference shows up as uneven gaps. Non-breaking spaces make it draw a line as
// one run, which means the headline has to be wrapped here.
const oneRun = (text: string) => text.replaceAll(' ', '\u00a0')

function wrap(text: string, maxChars: number) {
  const lines: string[] = []
  for (const word of text.split(' ')) {
    const last = lines.at(-1)
    if (last !== undefined && last.length + 1 + word.length <= maxChars) lines[lines.length - 1] = `${last} ${word}`
    else lines.push(word)
  }
  return lines
}

export default function OpengraphImage() {
  const { personal } = portfolioData
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#070707',
          color: '#f0f0f0',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34 }}>{oneRun(personal.name)}</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 66, lineHeight: 1.15 }}>
          {wrap(personal.headline, 34).map((line) => (
            <div key={line} style={{ display: 'flex' }}>{oneRun(line)}</div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, color: '#a3a3a3' }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#f5324f', marginRight: 18 }} />
          {oneRun('Go · TypeScript · Kubernetes · AWS')}
        </div>
      </div>
    ),
    size,
  )
}
