import type { Metadata, Viewport } from 'next'
import { Inter, Syne } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
})

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Vexaro Studio — Professionelle Webseiten für kleine Unternehmen',
  description:
    'Wir erstellen moderne, schnelle Webseiten für Handwerker, Berater und Dienstleister in Deutschland. Ab 299 €. Jetzt Angebot anfordern.',
  openGraph: {
    title: 'Vexaro Studio',
    description: 'Professionelle Webseiten für kleine Unternehmen — ab 299 €',
    url: 'https://vexaro.design',
    siteName: 'Vexaro Studio',
    locale: 'de_DE',
    type: 'website',
  },
  metadataBase: new URL('https://vexaro.design'),
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0F',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`${inter.variable} ${syne.variable}`}>
      <body className="font-sans bg-background text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}
