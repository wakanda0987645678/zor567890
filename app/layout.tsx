import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Footer } from '@/app/components/Footer'
import { Providers } from '@/app/providers'
import { ClientLayout } from '@/app/components/ClientLayout'

const poppinsRounded = localFont({
  src: [
    {
      path: '../public/fonts/PoppinsRounded-Rounded.ttf',
      weight: '300',
    },
    {
      path: '../public/fonts/PoppinsRounded-Rounded.ttf',
      weight: '400',
    },
    {
      path: '../public/fonts/PoppinsRounded-Rounded.ttf',
      weight: '500',
    },
    {
      path: '../public/fonts/PoppinsRounded-Rounded.ttf',
      weight: '600',
    },
    {
      path: '../public/fonts/PoppinsRounded-Rounded.ttf',
      weight: '700',
    },
  ],
  variable: '--font-poppins-rounded',
  display: 'swap',
})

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppinsRounded.className} ${poppinsRounded.variable} ${arialNarrow.variable}`}>
        <Providers>
          <ClientLayout>
            {children}
          </ClientLayout>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}