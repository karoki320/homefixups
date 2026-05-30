import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Homefixups Hardware | Premium Home Improvement Solutions',
  description: "Nairobi's premier store for bathroom accessories, shower systems, kitchen sinks, and digital mixers. Quality hardware that transforms spaces.",
  keywords: 'hardware, bathroom accessories, kitchen sinks, shower systems, Nairobi, Kenya, home improvement',
  openGraph: {
    title: 'Homefixups Hardware',
    description: "Premium home improvement hardware in Nairobi, Kenya.",
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
