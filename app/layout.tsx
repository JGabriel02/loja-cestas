import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/contexts/cart-context"
import type React from "react"
import { Suspense } from "react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Cestas & Presentes - Presentes Especiais",
  description: "Cestas artesanais para momentos inesquecíveis",
  generator: "v0.app",
  icons: {
    icon: [
      { url: '/Logo - Dois Laços.jpg', type: 'image/jpeg' },
      { url: '/Logo - Dois Laços.jpg', sizes: '512x512', type: 'image/jpeg' }
    ],
    apple: [{ url: '/Logo - Dois Laços.jpg', sizes: '180x180', type: 'image/jpeg' }]
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${playfair.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <CartProvider>{children}</CartProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
