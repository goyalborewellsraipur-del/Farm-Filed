import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Farm Field — Agricultural Equipment & Products | Raipur, C.G.',
  description: 'Complete range of farming tools, machines, irrigation products & agricultural solutions. Best Price Available for farmers, dealers and bulk buyers across Chhattisgarh.',
  keywords: 'agricultural equipment Raipur, farming tools Chhattisgarh, irrigation products, harvesting equipment, drip kit, sprinkler system, Farm Field',
  openGraph: {
    title: 'Farm Field — Agricultural Equipment & Products',
    description: 'Complete range of farming tools, machines & agricultural solutions. Best Price Available.',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Toaster position="top-right" toastOptions={{
          style: { fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500 },
          success: { style: { background: '#14532d', color: '#fff' }, iconTheme: { primary: '#fbbf24', secondary: '#14532d' } },
          error: { style: { background: '#dc2626', color: '#fff' } },
        }} />
      </body>
    </html>
  )
}
