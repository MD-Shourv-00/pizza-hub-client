import localFont from "next/font/local"
import { ThemeProvider } from "@/components/providers/theme-provider"
import "./globals.css"
import { Toaster } from "react-hot-toast"
import { CategoryProvider } from "@/components/providers/CategoryProvider"

const bricolage = localFont({
  src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
})

const instrument = localFont({
  src: "./fonts/instrument-sans-latin-wght-normal.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
})

const dmMono = localFont({
  src: [
    {
      path: "./fonts/dm-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/dm-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-dm-mono",
  display: "swap",
})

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
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
