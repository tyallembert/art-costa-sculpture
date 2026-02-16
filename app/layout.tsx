import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import Script from 'next/script'
import { ToastProvider } from "@/components/Toast"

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
    "Vermont artist",
    "Putney VT art"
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
  icons: {
    icon: "/favicon.ico",  // Points to public/favicon.ico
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
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-QHW64SJFPP"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QHW64SJFPP', { page_path: window.location.pathname });
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  )
}
