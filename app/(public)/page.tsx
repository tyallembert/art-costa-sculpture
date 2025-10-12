// app/page.tsx

import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';

// If you have these types elsewhere, keep them imported from your types file
type SupabaseImage = {
  name: string;
};

type Artwork = {
  id: string | number;
  title: string;
  folder_path: string;
  images?: string[];
};

export const metadata: Metadata = {
  title: 'Art Costa | Unique Cardboard Sculptures & Eco-Friendly Art',
  description:
    "Explore Art Costa's innovative cardboard sculptures, crafted from recycled materials. Discover unique, eco-friendly art pieces that transform cardboard into stunning, sustainable sculptures.",
  keywords: ['Art Costa', 'cardboard sculptures', 'eco-friendly art', 'sustainable art'],
  alternates: {
    canonical: 'https://www.artcostasculpture.com/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.artcostasculpture.com/',
    title: 'Art Costa | Unique Cardboard Sculptures & Eco-Friendly Art',
    description:
      "Explore Art Costa's unique cardboard sculptures. Sustainable art made from recycled materials, crafted into beautiful, eco-friendly sculptures.",
  },
};

// Optional viewport config (replaces <meta name="viewport"> etc.)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default async function Home() {
  // Query all artwork
  const supabase = await createClient()
  const { data: artworks, error } = await supabase.from('artworks').select();

  if (error) {
    console.error('Error fetching artworks:', error);
  }

  const safeArtworks: Artwork[] = Array.isArray(artworks) ? artworks : [];

  // Fetch images for each artwork concurrently
  const artworksWithImages = await Promise.all(
    safeArtworks.map(async (artwork: Artwork) => {
      const images = await getImages(artwork.folder_path);
      return { ...artwork, images };
    })
  );

  // Fetch all images for a given folder
  async function getImages(folderName: string): Promise<string[]> {
    try {
      const { data: images, error } = await supabase
        .storage
        .from('sculpture-images')
        .list(folderName, {
          limit: 100,
          offset: 0,
          sortBy: { column: 'name', order: 'asc' },
        });

      if (error || !images) {
        console.error('Error fetching images:', error);
        return [];
      }

      // Map image names to public URLs
      const allImageLinks = images.map((image: SupabaseImage) => {
        const { data } = supabase
          .storage
          .from('sculpture-images')
          .getPublicUrl(`${folderName}/${image.name}`);
        return data.publicUrl;
      });

      return allImageLinks;
    } catch (err) {
      console.error('Unexpected error:', err);
      return [];
    }
  }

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
