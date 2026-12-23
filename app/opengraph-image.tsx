import { ImageResponse } from 'next/og'
import { portfolioData } from '@/lib/data'

export const alt = 'Paul Doho, Software Engineer in London'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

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
        <div style={{ display: 'flex', fontSize: 34 }}>{personal.name}</div>
        <div style={{ display: 'flex', fontSize: 66, lineHeight: 1.15, letterSpacing: -2 }}>{personal.headline}</div>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, color: '#a3a3a3' }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#f5324f', marginRight: 18 }} />
          Go · TypeScript · Kubernetes · AWS
        </div>
      </div>
    ),
    size,
  )
}
