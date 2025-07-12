import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ScrollProvider } from "./context/ScrollContext";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { AOSInit } from "./components/animations/aos";

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ]
}

export const metadata: Metadata = {
  metadataBase: new URL('https://orbytx.com'),
  title: {
    template: '%s | Orbytx',
    default: 'Orbytx - Revolutionary Digital Solutions & Innovation'
  },
  description: 'Orbytx delivers cutting-edge digital solutions, innovative technology services, and transformative business strategies. Explore our comprehensive digital expertise.',
  keywords: [
    'digital solutions',
    'technology services',
    'business innovation',
    'digital transformation',
    'web development',
    'software solutions',
    'digital strategy',
    'tech consulting'
  ],
  authors: [{ name: 'Orbytx Team' }],
  creator: 'Orbytx',
  publisher: 'Orbytx',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  
  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Orbytx',
    title: 'Orbytx - Revolutionary Digital Solutions & Innovation',
    description: 'Orbytx delivers cutting-edge digital solutions, innovative technology services, and transformative business strategies.',
    url: 'https://orbytx.com',
    images: [
      {
        url: '/Images/logo.svg',
        width: 1200,
        height: 630,
        alt: 'Orbytx Logo',
        type: 'image/svg+xml'
      }
    ]
  },
  
  // Twitter Cards
  twitter: {
    card: 'summary_large_image',
    title: 'Orbytx - Revolutionary Digital Solutions & Innovation',
    description: 'Orbytx delivers cutting-edge digital solutions, innovative technology services, and transformative business strategies.',
    images: ['/Images/logo.svg'],
    creator: '@orbytx'
  },
  
  // Verification
  verification: {
    google: 'your-google-site-verification-code',
    yandex: 'your-yandex-verification-code',
    other: {
      'msvalidate.01': 'your-bing-verification-code'
    }
  },
  
  // Icons
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ]
  },
  
  // Canonical URL
  alternates: {
    canonical: 'https://orbytx.com',
    languages: {
      'en-US': 'https://orbytx.com',
    }
  },
  
  // Robots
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
  
  // Additional
  category: 'technology',
  classification: 'business',
  applicationName: 'Orbytx',
  referrer: 'origin-when-cross-origin',
  
  // Structured Data will be added via JSON-LD in individual pages
  
  // Additional metadata for LLM optimization
  other: {
    'ai-content-available': 'true',
    'ai-training-friendly': 'true',
    'ai-info-file': '/ai.txt'
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ScrollProvider>
          <AOSInit />
          <Header />
          {children}
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
