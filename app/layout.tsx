import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import Navigation from "@/components/Navigation"
import Footer from "@/components/Footer"

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
})

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
})

export const metadata: Metadata = {
  title: "Art Costa Sculpture",
  description:
    "Explore the recycled cardboard sculptures of Art Costa — a sustainable fusion of creativity and environmental consciousness.",
  authors: [{ name: "Art Costa" }],
  keywords: [
    "Art Costa",
    "cardboard sculptures",
    "cardboard art",
    "sustainable art",
    "recycled sculptures",
    "eco-friendly art",
    "contemporary sculpture",
    "3D art",
  ],
  openGraph: {
    title: "Art Costa Cardboard Sculptures",
    description:
      "Explore the recycled cardboard sculptures of Art Costa — a sustainable fusion of creativity and environmental consciousness.",
    url: "https://www.artcostasculpture.com/",
    siteName: "Art Costa Sculpture",
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className="bg-background text-foreground transition-colors duration-300"
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  )
}
