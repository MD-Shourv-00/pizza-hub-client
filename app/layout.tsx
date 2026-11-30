import type { Metadata } from "next"
import { Bricolage_Grotesque, DM_Mono, Instrument_Sans } from "next/font/google"
import "./globals.css"
import { CategoryProvider } from "@/components/providers/CategoryProvider"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { Toaster } from "react-hot-toast"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
})

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
})

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "PizzaHub | Find Your Favourite Slice",
  description: "Discover delicious pizzas and local kitchens with PizzaHub.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${dmMono.variable}`}
    >
      <body>
        <ThemeProvider>
          <CategoryProvider>{children}</CategoryProvider>
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  )
}
