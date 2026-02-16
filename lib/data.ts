import { unstable_cache } from 'next/cache';
import { createServerClient } from '@supabase/ssr';

// Create a simple Supabase client without cookie handling for cached queries
// This is safe because we're only reading public data
function createCacheableClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => [],
        setAll: () => {},
      },
    }
  );
}

type Artwork = {
  id: string | number;
  title: string;
  description?: string;
  year: string;
  folder_path: string;
  images?: string[];
};

type ArtworkNavItem = {
  title: string;
  folder_path: string;
};

// Cached function to get all artworks
export const getAllArtworks = unstable_cache(
  async (): Promise<Artwork[]> => {
    const supabase = createCacheableClient();
    const { data: artworks, error } = await supabase
      .from('artworks')
      .select()
      .order('id', { ascending: true });

    if (error) {
      console.error('Error fetching artworks:', error);
      return [];
    }

    return artworks || [];
  },
  ['all-artworks'],
  { revalidate: 3600, tags: ['artworks'] } // Cache for 1 hour
);

// Cached function to get a single artwork by folder path
export const getArtworkByFolderPath = unstable_cache(
  async (folderPath: string): Promise<Artwork | null> => {
    const supabase = createCacheableClient();
    const { data, error } = await supabase
      .from('artworks')
      .select()
      .eq('folder_path', folderPath)
      .single();

    if (error) {
      console.error('Error fetching artwork:', error);
      return null;
    }

    return data;
  },
  ['artwork-by-folder'],
  { revalidate: 3600, tags: ['artworks'] }
);

// Cached function to get artwork navigation list
export const getArtworkNavList = unstable_cache(
  async (): Promise<ArtworkNavItem[]> => {
    const supabase = createCacheableClient();
    const { data, error } = await supabase
      .from('artworks')
      .select('title, folder_path');

    if (error) {
      console.error('Error fetching artwork nav:', error);
      return [];
    }

    return data || [];
  },
  ['artwork-nav'],
  { revalidate: 3600, tags: ['artworks'] }
);

// Cached function to get images for a folder
export const getImagesForFolder = unstable_cache(
  async (folderName: string): Promise<string[]> => {
    try {
      const supabase = createCacheableClient();
      const { data: images, error } = await supabase.storage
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

      // Filter out placeholder files and map to public URLs
      const allImageLinks = images
        .filter((image) => !image.name.startsWith('.'))
        .map((image) => {
          const { data } = supabase.storage
            .from('sculpture-images')
            .getPublicUrl(`${folderName}/${image.name}`);
          return data.publicUrl;
        });

      return allImageLinks;
    } catch (err) {
      console.error('Unexpected error:', err);
      return [];
    }
  },
  ['folder-images'],
  { revalidate: 3600, tags: ['images'] }
);

// Get all artworks with their images (for homepage)
export async function getAllArtworksWithImages(): Promise<Artwork[]> {
  const artworks = await getAllArtworks();

  const artworksWithImages = await Promise.all(
    artworks.map(async (artwork) => {
      const images = await getImagesForFolder(artwork.folder_path);
      return { ...artwork, images };
    })
  );

  return artworksWithImages;
}

type Exhibition = {
  id: number;
  created_at: string;
  title: string;
  location: string;
  date: string;
};

// Cached function to get all exhibitions
export const getAllExhibitions = unstable_cache(
  async (): Promise<Exhibition[]> => {
    const supabase = createCacheableClient();
    const { data, error } = await supabase.from('exhibitions').select();

    if (error) {
      console.error('Error fetching exhibitions:', error);
      return [];
    }

    return data || [];
  },
  ['all-exhibitions'],
  { revalidate: 3600, tags: ['exhibitions'] }
);
