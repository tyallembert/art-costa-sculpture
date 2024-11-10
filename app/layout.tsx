import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Head from "next/head";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Art Costa Sculpture"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Head>
        <meta name="author" content="Art Costa" />
        <meta name="keywords" content="Art Costa, cardboard sculptures, cardboard art, sustainable art, recycled sculptures, eco-friendly art, contemporary sculpture, 3D art" />
        <meta property="og:https://www.artcostasculpture.com/" content="Art Costa Cardboard Sculptures" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        </Head>
        <Navigation />
        <main className="p-2">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
