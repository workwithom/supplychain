import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import { MainNav } from "@/components/ui/nav-menu"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Supply Chain Risk Analysis Dashboard",
  description: "AI-powered supply chain vulnerability assessment and real-time monitoring",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <body className="font-sans">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4">
            <MainNav />
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
