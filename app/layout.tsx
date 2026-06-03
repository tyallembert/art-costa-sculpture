import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import Script from 'next/script'
import { ToastProvider } from "@/components/Toast"
import { Toaster } from "@/components/ui/sonner"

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
  metadataBase: new URL("https://www.artcostasculpture.com"),
  title: {
    default: "Art Costa Sculpture | Vermont Cardboard Artist",
    template: "%s | Art Costa Sculpture",
  },
  description:
    "Discover the unique recycled cardboard sculptures of Art Costa, a Vermont-based artist in Putney, VT. Sustainable eco-friendly art transforming recycled materials into stunning contemporary sculptures.",
  authors: [{ name: "Art Costa" }],
  creator: "Art Costa",
  publisher: "Art Costa Sculpture",
  keywords: [
    // Artist identity
    "Art Costa",
    "Art Costa sculptor",
    "Art Costa artist",
    // Location-specific (Vermont focus)
    "Vermont artist",
    "Vermont sculptor",
    "Vermont sculpture",
    "Vermont art",
    "Putney Vermont artist",
    "Putney VT art",
    "New England artist",
    "New England sculpture",
    "Vermont contemporary art",
    "Vermont fine art",
    "Green Mountain State artist",
    // Medium-specific
    "cardboard sculptures",
    "cardboard art",
    "cardboard sculptor",
    "recycled cardboard art",
    "paper sculpture",
    // Style and values
    "sustainable art",
    "eco-friendly art",
    "recycled sculptures",
    "recycled materials art",
    "environmental art",
    "contemporary sculpture",
    "modern sculpture",
    "3D art",
    "sculptural art",
    // Intent-based
    "buy sculpture Vermont",
    "art commissions Vermont",
    "custom sculptures",
    "sculpture gallery Vermont",
    "art exhibitions Vermont",
  ],
  openGraph: {
    title: "Art Costa | Vermont Cardboard Sculptor",
    description:
      "Explore the recycled cardboard sculptures of Art Costa — a Vermont artist creating sustainable, eco-friendly contemporary art in Putney, VT.",
    url: "https://www.artcostasculpture.com/",
    siteName: "Art Costa Sculpture",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Art Costa Cardboard Sculptures - Vermont Artist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Art Costa | Vermont Cardboard Sculptor",
    description:
      "Discover unique recycled cardboard sculptures by Vermont artist Art Costa. Sustainable, eco-friendly contemporary art from Putney, VT.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "SvVOzRoCu3CTgMpzIqnXE2rTRkj1zgnDB9VGgpAyrhY",
  },
  alternates: {
    canonical: "https://www.artcostasculpture.com",
  },
  icons: {
    icon: "/favicon.ico",
  },
  category: "Art & Sculpture",
}

// JSON-LD Structured Data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.artcostasculpture.com/#artist",
      name: "Art Costa",
      jobTitle: "Sculptor",
      description:
        "Vermont-based artist specializing in recycled cardboard sculptures, creating sustainable eco-friendly contemporary art.",
      url: "https://www.artcostasculpture.com",
      sameAs: [],
      knowsAbout: [
        "Cardboard Sculpture",
        "Recycled Art",
        "Sustainable Art",
        "Contemporary Sculpture",
      ],
      workLocation: {
        "@type": "Place",
        name: "Putney, Vermont",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Putney",
          addressRegion: "VT",
          addressCountry: "US",
        },
      },
    },
    {
      "@type": "ArtGallery",
      "@id": "https://www.artcostasculpture.com/#gallery",
      name: "Art Costa Sculpture",
      description:
        "Online gallery showcasing recycled cardboard sculptures by Vermont artist Art Costa.",
      url: "https://www.artcostasculpture.com",
      founder: {
        "@id": "https://www.artcostasculpture.com/#artist",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Putney",
        addressRegion: "Vermont",
        postalCode: "05346",
        addressCountry: "US",
      },
      areaServed: [
        {
          "@type": "State",
          name: "Vermont",
        },
        {
          "@type": "Country",
          name: "United States",
        },
      ],
      knowsAbout: [
        "Sculpture",
        "Cardboard Art",
        "Recycled Materials",
        "Sustainable Art",
        "Vermont Art",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.artcostasculpture.com/#website",
      url: "https://www.artcostasculpture.com",
      name: "Art Costa Sculpture",
      description: "Vermont cardboard sculptor creating sustainable art from recycled materials",
      publisher: {
        "@id": "https://www.artcostasculpture.com/#artist",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://www.artcostasculpture.com/#business",
      name: "Art Costa Sculpture Studio",
      description:
        "Vermont sculpture studio specializing in recycled cardboard art and sustainable sculptures.",
      url: "https://www.artcostasculpture.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Putney",
        addressRegion: "VT",
        postalCode: "05346",
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 42.9759,
        longitude: -72.5176,
      },
      areaServed: {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: 42.9759,
          longitude: -72.5176,
        },
        geoRadius: "100 mi",
      },
      priceRange: "$$",
      image: "https://www.artcostasculpture.com/og-image.jpg",
    },
  ],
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
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  )
}
