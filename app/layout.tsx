'use client'

import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Footer } from '@/app/components/Footer'
import { Header } from '@/app/components/Header'
import { Providers } from '@/app/providers'
import { useState, createContext, useContext } from 'react'

const arialNarrow = localFont({
  src: [
    {
      path: '../public/fonts/arialnarrow.ttf',
      weight: '400',
    },
    {
      path: '../public/fonts/arialnarrow_bold.ttf',
      weight: '700',
    },
    {
      path: '../public/fonts/arialnarrow_bolditalic.ttf',
      weight: '700',
      style: 'italic',
    },
    {
      path: '../public/fonts/arialnarrow_italic.ttf',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-arial-narrow',
})

export const metadata: Metadata = {
  title: 'Zora Starter App',
  description: 'Get started with Zora',
  openGraph: {
    images: {
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Zora Starter App',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zora Starter App',
    description: 'Get started with Zora',
    images: ['/og-image.png'],
  },
}

interface NavigationContextType {
  selectedView: string
  setSelectedView: (view: string) => void
}

const NavigationContext = createContext<NavigationContextType>({
  selectedView: '',
  setSelectedView: () => {},
})

export const useNavigation = () => useContext(NavigationContext)

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [selectedView, setSelectedView] = useState<string>('')

  return (
    <html lang="en">
      <body className={arialNarrow.className}>
        <Providers>
          <NavigationContext.Provider value={{ selectedView, setSelectedView }}>
            <div className="min-h-screen flex flex-col">
              <Header onSelectView={setSelectedView} selectedView={selectedView} />
              <main className="flex-grow">{children}</main>
              <Footer />
            </div>
          </NavigationContext.Provider>
        </Providers>
      </body>
    </html>
  )
}