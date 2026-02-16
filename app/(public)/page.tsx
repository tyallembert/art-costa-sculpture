// app/page.tsx

import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllArtworksWithImages } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Vermont Cardboard Sculptures | Eco-Friendly Art by Art Costa',
  description:
    "Discover Art Costa's innovative cardboard sculptures in Putney, Vermont. Browse the complete collection of unique, sustainable sculptures crafted from recycled materials by this acclaimed Vermont artist.",
  keywords: [
    'Art Costa',
    'Vermont sculpture',
    'Vermont artist',
    'cardboard sculptures',
    'Putney Vermont art',
    'eco-friendly art Vermont',
    'sustainable sculpture',
    'New England artist',
    'recycled art',
    'contemporary Vermont art',
  ],
  alternates: {
    canonical: 'https://www.artcostasculpture.com/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.artcostasculpture.com/',
    title: 'Art Costa | Vermont Cardboard Sculptor',
    description:
      "Explore Art Costa's unique cardboard sculptures from Putney, Vermont. Sustainable art made from recycled materials.",
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Art Costa | Vermont Cardboard Sculptor',
    description: "Browse unique recycled cardboard sculptures by Vermont artist Art Costa.",
    images: ['/og-image.jpg'],
  },
};

// Optional viewport config (replaces <meta name="viewport"> etc.)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default async function Home() {
  const artworksWithImages = await getAllArtworksWithImages();

  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-4 mx-8 mt-6">
      {artworksWithImages.map((artwork) => {
        const firstImage = artwork.images?.[0];
        return (
          <Link
            href={`/${artwork.folder_path}`}
            key={artwork.id}
            className="relative block group overflow-hidden rounded-2xl bg-card hover:shadow-lg mb-2 transition-all duration-300"
          >
            {firstImage ? (
              <Image
                src={firstImage}
                alt={artwork.title}
                width={800}
                height={600}
                className="w-full h-auto object-cover rounded-2xl opacity-90 group-hover:opacity-100 transition-opacity"
              />
            ) : (
              <div className="w-full h-64 bg-secondary/20 rounded-2xl animate-pulse" />
            )}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h2 className="text-lg md:text-3xl font-bold text-secondary text-shadow-sm text-shadow-primary tracking-wide uppercase group-hover:translate-y-[-2px] transition-transform">
                {artwork.title}
              </h2>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
