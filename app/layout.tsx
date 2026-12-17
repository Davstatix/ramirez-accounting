import type { Metadata } from 'next'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'

export const metadata: Metadata = {
  title: 'Gemelo Accounting | Small Business Bookkeeping in New York',
  icons: { icon: '/gemelo/logo.svg' },
  description:
    'Expert bookkeeping services for small businesses. Monthly bookkeeping, reconciliations, financial statements, and more.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body id="top">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
