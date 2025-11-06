import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  metadataBase: new URL('https://agentic-cafab3bd.vercel.app'),
  title: {
    default: 'Premium Tools Hub - Advanced Online Utilities & AI-Powered Tools',
    template: '%s | Premium Tools Hub'
  },
  description: 'Access a comprehensive suite of premium online tools with AI-powered features. Text editing, image processing, code utilities, calculators, and more - all in one lightning-fast platform.',
  keywords: ['online tools', 'AI tools', 'text editor', 'image tools', 'code formatter', 'calculators', 'productivity tools', 'web utilities', 'free online tools'],
  authors: [{ name: 'Premium Tools Hub' }],
  creator: 'Premium Tools Hub',
  publisher: 'Premium Tools Hub',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://agentic-cafab3bd.vercel.app',
    title: 'Premium Tools Hub - Advanced Online Utilities & AI-Powered Tools',
    description: 'Access a comprehensive suite of premium online tools with AI-powered features.',
    siteName: 'Premium Tools Hub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Tools Hub - Advanced Online Utilities & AI-Powered Tools',
    description: 'Access a comprehensive suite of premium online tools with AI-powered features.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased bg-gradient-to-br from-slate-50 via-white to-blue-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
