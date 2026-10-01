import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import '../../../app/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Next - Store Auth',
  description: 'Next Ecommerce Store',
}

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning={true}>
        <body className={inter.className}>{children}</body>
      </html>
    </ClerkProvider>
  )
}

// SSR -> (lado server) se manejan las paginas como staticas
// Client -> (lado cliente) se toman las paginas estaticas y se dispara un signal
// suppressHydrationWarning -> evita comportamientos anomalos para SSR