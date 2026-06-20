import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins, Inter, Geist_Mono } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
})
const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://rahayuciptamandiri.co.id'),
  title: {
    default: 'Rahayu Cipta Mandiri | Kontraktor Tangerang Terpercaya',
    template: '%s | Rahayu Cipta Mandiri',
  },
  description:
    'Rahayu Cipta Mandiri adalah perusahaan kontraktor profesional di Kota Tangerang yang melayani konstruksi bangunan, renovasi, pekerjaan sipil, dan konsultasi arsitektur. Membangun Kepercayaan, Mewujudkan Impian.',
  keywords: [
    'kontraktor Tangerang',
    'jasa konstruksi Tangerang',
    'renovasi rumah Tangerang',
    'kontraktor bangunan',
    'jasa bangun rumah',
    'pekerjaan sipil',
    'Rahayu Cipta Mandiri',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'Rahayu Cipta Mandiri | Kontraktor Tangerang Terpercaya',
    description:
      'Kontraktor profesional di Kota Tangerang untuk konstruksi, renovasi, dan pekerjaan sipil.',
    type: 'website',
    locale: 'id_ID',
  },
}

export const viewport: Viewport = {
  themeColor: '#1e2a4a',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${inter.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
