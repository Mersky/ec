import type React from "react"
import type { Metadata } from "next"
import { Lato, Nunito } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Analytics } from "@/components/analytics"
import { Suspense } from "react"

const nunito = Nunito({ weight: ["200"], subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ink Masters | Premium Tattoo Studio",
  description: "Professional tattoo studio offering custom designs, cover-ups, and touch-ups by experienced artists.",
  keywords: "tattoo, studio, ink, artists, custom designs, professional tattoo",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={nunito.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <Suspense>
                <main className="flex-1">{children}</main>
              </Suspense>
              <Footer />
            </div>
            <Analytics />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
