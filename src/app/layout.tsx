import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.com'), // Replace with your actual domain
  title: 'Coming Soon - Revolutionary Senior Living Technology',
  description: 'Get ready for the most advanced AI solutions designed specifically for seniors. Join our early access list and be among the first to experience the future of senior living technology.',
  keywords: 'coming soon, senior technology, AI for seniors, elderly care, smart home, health monitoring, family connections, independent living',
  authors: [{ name: 'Senior Living Team' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Coming Soon - Revolutionary Senior Living Technology',
    description: 'Get ready for the most advanced AI solutions designed specifically for seniors. Join our early access list and be among the first to experience the future of senior living technology.',
    type: 'website',
    locale: 'en_US',
    url: 'https://your-domain.com', // Replace with your actual domain
    siteName: 'Senior Living Technology',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Coming Soon - Revolutionary Senior Living Technology',
    description: 'Get ready for the most advanced AI solutions designed specifically for seniors.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
