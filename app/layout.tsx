import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AniWorld - Watch Anime Online",
  description: "Watch the latest anime online in HD quality",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#1a1927] text-white min-h-screen`}>
        <Header />
        {children}
      </body>
    </html>
  )
}

