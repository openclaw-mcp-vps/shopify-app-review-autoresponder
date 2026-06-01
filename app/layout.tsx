import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shopify App Review Autoresponder',
  description: 'Auto-respond to Shopify app store reviews intelligently. Monitor reviews and generate contextual responses to maintain your ratings.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="99f354fa-3b1e-4ed0-a3ca-a3bbcdeb0c2d"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
