import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import { cn } from '@/lib/utils'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FitTracker - Your Personal Fitness Companion',
  description: 'Track your workouts, monitor progress, and achieve your fitness goals with our comprehensive fitness tracking app.',
  keywords: ['fitness', 'workout', 'exercise', 'health', 'tracking', 'goals'],
  authors: [{ name: 'FitTracker Team' }],
  creator: 'FitTracker',
  publisher: 'FitTracker',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://fittracker.app'),
  openGraph: {
    title: 'FitTracker - Your Personal Fitness Companion',
    description: 'Track your workouts, monitor progress, and achieve your fitness goals with our comprehensive fitness tracking app.',
    url: 'https://fittracker.app',
    siteName: 'FitTracker',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FitTracker - Fitness Tracking App',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FitTracker - Your Personal Fitness Companion',
    description: 'Track your workouts, monitor progress, and achieve your fitness goals with our comprehensive fitness tracking app.',
    images: ['/og-image.jpg'],
    creator: '@fittracker',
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
    google: 'your-google-verification-code',
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={cn(
        inter.className,
        "min-h-screen bg-background font-sans antialiased"
      )}>
        <div className="relative flex min-h-screen flex-col">
          {/* Navigation */}
          <Navigation />
          
          {/* Main Content */}
          <main className="flex-1">
            <div className="container mx-auto px-4 py-6 lg:px-8">
              {children}
            </div>
          </main>
          
          {/* Footer */}
          <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 py-6 lg:px-8">
              <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                <div className="flex flex-col items-center gap-2 md:items-start">
                  <p className="text-sm text-muted-foreground">
                    © 2024 FitTracker. All rights reserved.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Your personal fitness journey starts here.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <a 
                    href="/privacy" 
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </a>
                  <a 
                    href="/terms" 
                    className="hover:text-foreground transition-colors"
                  >
                    Terms of Service
                  </a>
                  <a 
                    href="/support" 
                    className="hover:text-foreground transition-colors"
                  >
                    Support
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </div>
        
        {/* Background Pattern */}
        <div className="fixed inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] dark:bg-slate-950 dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]" />
      </body>
    </html>
  )
}