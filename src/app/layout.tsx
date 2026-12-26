import type { Metadata, Viewport } from 'next'
import { Source_Sans_3 } from 'next/font/google'
import ServiceWorkerRegister from './service-worker-register'
import './globals.css'

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-duitpad-sans',
})

export const metadata: Metadata = {
  title: 'DuitPad',
  applicationName: 'DuitPad',
  description: 'Aplikasi pencatatan keuangan pribadi DuitPad',
  icons: {
    icon: '/duitpad-icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#4f46e5',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={sourceSans.variable}>
      <body>
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  )
}