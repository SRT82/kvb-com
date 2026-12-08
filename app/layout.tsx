import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Baloo_2, Mukta } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/components/language-provider'

const baloo = Baloo_2({
  subsets: ['devanagari', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-baloo',
})

const mukta = Mukta({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mukta',
})

export const metadata: Metadata = {
  title: 'KVB कृषी सेवा केंद्र | खते, कीटकनाशके, बुरशीनाशके',
  description:
    'KVB कृषी सेवा केंद्र - दर्जेदार खते, कीटकनाशके, बुरशीनाशके आणि तणनाशके योग्य दरात. पीक सल्ला आणि शेतकऱ्यांसाठी विश्वासू सेवा.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#2f6b45',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="mr" className={`${baloo.variable} ${mukta.variable} bg-background`}>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
