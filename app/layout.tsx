import './globals.css'

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Studio Atlas',
    template: '%s | Studio Atlas',
  },
  description:
    'Product design and frontend implementation studio focused on fast, polished digital experiences.',
  metadataBase: new URL('https://studio-atlas.example'),
  openGraph: {
    title: 'Studio Atlas',
    description:
      'Product design and frontend implementation studio focused on fast, polished digital experiences.',
    url: 'https://studio-atlas.example',
    siteName: 'Studio Atlas',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Studio Atlas',
    description:
      'Product design and frontend implementation studio focused on fast, polished digital experiences.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex flex-col min-h-full">{children}</body>
    </html>
  )
}
