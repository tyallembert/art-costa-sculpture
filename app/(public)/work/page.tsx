import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllArtworksWithImages } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Work | Art Costa Cardboard Sculptures',
  description:
    "Browse the complete collection of Art Costa's cardboard sculptures. Each piece is handcrafted from recycled materials in Putney, Vermont.",
  keywords: [
    'Art Costa sculptures',
    'cardboard art collection',
    'Vermont sculpture gallery',
    'recycled art portfolio',
    'sustainable sculptures',
  ],
  alternates: {
    canonical: 'https://www.artcostasculpture.com/work',
  },
  openGraph: {
    title: 'Work | Art Costa Cardboard Sculptures',
    description: "Browse Art Costa's complete collection of cardboard sculptures from Vermont.",
    url: 'https://www.artcostasculpture.com/work',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Work | Art Costa Sculptures',
    description: "Explore the full collection of recycled cardboard sculptures.",
    images: ['/og-image.jpg'],
  },
};

export default async function WorkPage() {
  const artworksWithImages = await getAllArtworksWithImages();

  return (
    <div className="min-h-screen">
      {/* Page header */}
      <div className="text-center py-12 md:py-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Work</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto px-6">
          A collection of cardboard sculptures crafted from recycled materials
        </p>
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-8 pb-12">
        {artworksWithImages.map((artwork) => {
          const firstImage = artwork.images?.[0];
          return (
            <Link
              href={`/${artwork.folder_path}`}
              key={artwork.id}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-card"
            >
              {firstImage ? (
                <Image
                  src={firstImage}
                  alt={artwork.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              ) : (
                <div className="w-full h-full bg-secondary/20 animate-pulse" />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Card Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="text-xl md:text-2xl font-semibold text-white tracking-tight group-hover:translate-y-[-4px] transition-transform">
                  {artwork.title}
                </h2>
                {artwork.year && (
                  <p className="mt-1 text-white/70 text-sm">
                    {new Date(artwork.year).getUTCFullYear()}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
