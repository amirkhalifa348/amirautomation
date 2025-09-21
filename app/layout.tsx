import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import PageTransition from "../components/page-transition"

export const metadata: Metadata = {
  title: "Amir Automation - LinkedIn Outreach for Egyptian Professionals & Middle East Businesses",
  description:
    "LinkedIn outreach service helping Egyptian professionals and businesses build meaningful connections across Egypt and the Middle East region. Cultural expertise, bilingual support, MENA market focus.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  )
}
