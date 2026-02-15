import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Kriti Priya | Project Manager & Community Builder',
  description: 'Founder of Karmika, Google Student Ambassador, and Project Manager passionate about building tech communities and scalable digital solutions.',
  keywords: ['Kriti Priya', 'Project Manager', 'Community Builder', 'Karmika', 'Google Student Ambassador', 'GDG Organizer', 'Full Stack Developer', 'Tech Community', 'Women in Tech'],
  authors: [{ name: 'Kriti Priya' }],
  creator: 'Kriti Priya',
  publisher: 'Kriti Priya',
  metadataBase: new URL('https://kritipriya.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Kriti Priya | Project Manager & Community Builder',
    description: 'Founder of Karmika, Google Student Ambassador, and Project Manager passionate about building tech communities and scalable digital solutions.',
    url: 'https://kritipriya.com',
    siteName: 'Kriti Priya Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/hero.png',
        width: 1200,
        height: 630,
        alt: 'Kriti Priya - Project Manager & Community Builder',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kriti Priya | Project Manager & Community Builder',
    description: 'Founder of Karmika, Google Student Ambassador, and Project Manager passionate about building tech communities.',
    creator: '@KritiPriya1206',
    images: ['/hero.png'],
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
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
