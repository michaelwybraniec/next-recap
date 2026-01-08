import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Payment App',
  description: 'Payment app with Stripe integration and surcharge calculation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

