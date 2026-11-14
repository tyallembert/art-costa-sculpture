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
  display_order?: number | null;
  image_captions?: Record<string, string>;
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
      .order('display_order', { ascending: true, nullsFirst: false })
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

// Get all artworks with their images (for gallery page)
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

// Get recent artworks with images (for homepage)
export async function getRecentArtworks(limit: number = 3): Promise<Artwork[]> {
  const supabase = createCacheableClient();
  const { data: artworks, error } = await supabase
    .from('artworks')
    .select()
    .order('id', { ascending: false })
    .limit(limit);

  if (error || !artworks) {
    console.error('Error fetching recent artworks:', error);
    return [];
  }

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

type AboutContent = {
  id: number;
  title: string;
  bio_paragraphs: string[];
  hero_image_url: string;
  secondary_image_url: string;
  updated_at: string;
};

type ContactInfo = {
  id: number;
  heading: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  updated_at: string;
};

// Default about content (fallback if database is empty)
const defaultAboutContent: AboutContent = {
  id: 1,
  title: 'Art Costa',
  bio_paragraphs: [
    "My sculptures are the results of a lifelong passion for the re-purposing of found objects and materials. Having grown up on a California dairy farm, nothing was ever wasted. Making my own toys with whatever was available graduated to the construction of art from whatever was free, or at least cheap at yard sales, influenced heavily by the California Funk art movement in the 1970's and '80's.",
    'My current focus is on sculptures inspired by my interest in life forms we are finding in the deepest parts of the ocean. They are made of cardboard, scavenged from the back of appliance stores, in combination with natural materials and paper mache.',
  ],
  hero_image_url: '/storage/v1/object/public/other-images/art_sitting.jpeg',
  secondary_image_url: '/storage/v1/object/public/other-images/art_sign.jpg',
  updated_at: new Date().toISOString(),
};

// Default contact info (fallback if database is empty)
const defaultContactInfo: ContactInfo = {
  id: 1,
  heading: 'Reach Out Now!',
  tagline: "Every fold begins a story — let's create yours together.",
  email: '',
  phone: '',
  address: '',
  updated_at: new Date().toISOString(),
};

// Cached function to get about page content
export const getAboutContent = unstable_cache(
  async (): Promise<AboutContent> => {
    const supabase = createCacheableClient();
    const { data, error } = await supabase
      .from('site_content')
      .select()
      .eq('type', 'about')
      .single();

    if (error || !data) {
      console.log('Using default about content');
      return defaultAboutContent;
    }

    // Handle both old format (bio_paragraph_1, bio_paragraph_2) and new format (bio_paragraphs array)
    let bio_paragraphs: string[] = [];
    if (Array.isArray(data.content?.bio_paragraphs)) {
      bio_paragraphs = data.content.bio_paragraphs;
    } else if (data.content?.bio_paragraph_1 || data.content?.bio_paragraph_2) {
      // Legacy format support
      if (data.content?.bio_paragraph_1) bio_paragraphs.push(data.content.bio_paragraph_1);
      if (data.content?.bio_paragraph_2) bio_paragraphs.push(data.content.bio_paragraph_2);
    } else {
      bio_paragraphs = defaultAboutContent.bio_paragraphs;
    }

    return {
      id: data.id,
      title: data.content?.title || defaultAboutContent.title,
      bio_paragraphs,
      hero_image_url: data.content?.hero_image_url || defaultAboutContent.hero_image_url,
      secondary_image_url: data.content?.secondary_image_url || defaultAboutContent.secondary_image_url,
      updated_at: data.updated_at,
    };
  },
  ['about-content'],
  { revalidate: 3600, tags: ['site-content'] }
);

// Cached function to get contact info
export const getContactInfo = unstable_cache(
  async (): Promise<ContactInfo> => {
    const supabase = createCacheableClient();
    const { data, error } = await supabase
      .from('site_content')
      .select()
      .eq('type', 'contact')
      .single();

    if (error || !data) {
      console.log('Using default contact info');
      return defaultContactInfo;
    }

    return {
      id: data.id,
      heading: data.content?.heading || defaultContactInfo.heading,
      tagline: data.content?.tagline || defaultContactInfo.tagline,
      email: data.content?.email || defaultContactInfo.email,
      phone: data.content?.phone || defaultContactInfo.phone,
      address: data.content?.address || defaultContactInfo.address,
      updated_at: data.updated_at,
    };
  },
  ['contact-info'],
  { revalidate: 3600, tags: ['site-content'] }
);

type HomeContent = {
  id: number;
  intro_headline: string;
  intro_description: string;
  updated_at: string;
};

// Default home content (fallback if database is empty)
const defaultHomeContent: HomeContent = {
  id: 1,
  intro_headline: 'Transforming Cardboard into Art',
  intro_description:
    'From his studio in Putney, Vermont, Art Costa creates striking sculptures entirely from recycled cardboard. Each piece celebrates the hidden beauty in everyday materials, proving that art can be both sustainable and extraordinary.',
  updated_at: new Date().toISOString(),
};

// Cached function to get home page content
export const getHomeContent = unstable_cache(
  async (): Promise<HomeContent> => {
    const supabase = createCacheableClient();
    const { data, error } = await supabase
      .from('site_content')
      .select()
      .eq('type', 'home')
      .single();

    if (error || !data) {
      console.log('Using default home content');
      return defaultHomeContent;
    }

    return {
      id: data.id,
      intro_headline: data.content?.intro_headline || defaultHomeContent.intro_headline,
      intro_description: data.content?.intro_description || defaultHomeContent.intro_description,
      updated_at: data.updated_at,
    };
  },
  ['home-content'],
  { revalidate: 3600, tags: ['site-content'] }
);
