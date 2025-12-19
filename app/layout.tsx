import type React from "react"
import type { Metadata } from "next"
import { Bebas_Neue, Playfair_Display, Poppins, Great_Vibes } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Sea Screen Production",
  description: "Your Complete Partner for Line Production, Events, Manpower & Creative Services in Malaysia",
  generator: 'v0.app',
  openGraph: {
    title: "Sea Screen Production",
    description: "Your Complete Partner for Line Production, Events, Manpower & Creative Services in Malaysia",
    url: "https://seascreen.production",
    siteName: "Sea Screen Production",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sea Screen Production",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sea Screen Production",
    description: "Your Complete Partner for Line Production, Events, Manpower & Creative Services in Malaysia",
    images: ["/og-image.jpg"],
  },
}

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
})

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
      </head>
      <body className={`${poppins.variable} ${bebas.variable} ${playfair.variable} ${greatVibes.variable} font-sans bg-background text-foreground antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
