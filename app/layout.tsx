import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/theme-provider'
import { ScrollRestoration } from '@/components/scroll-restoration'
import { Spotlight } from '@/components/spotlight'
import { siteUrl } from '@/lib/data'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: { url: '/icon.svg', type: 'image/svg+xml' } },
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700&display=swap"
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Spotlight />
          <ScrollRestoration />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
