import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import { Providers } from '../components/providers/provider'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Raspberry Pi Dashboard',
  description: 'Manage and monitor your Raspberry Pi devices with ease.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
