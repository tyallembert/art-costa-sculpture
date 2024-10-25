import { createSupa } from '@/utils/supabase/server';
import Image from 'next/image';
import Link from 'next/link';

async function getImages(supabase: any, folderName: string) {
  try {
    // Fetch all images for the project folder
    const { data: images, error } = await supabase
      .storage
      .from("sculpture-images")
      .list(folderName, {
        limit: 100,
        offset: 0,
        sortBy: { column: 'name', order: 'asc' },
      });

    if (error) {
      console.error("Error fetching images:", error);
      return [];
    }

    // Extract image names and get public urls
    const allImageLinks = images.map((image: any) => {
      const { data } = supabase
        .storage
        .from('sculpture-images')
        .getPublicUrl(`${folderName}/${image.name}`)
      return data.publicUrl;
    });
    // return all images for that sculptures
    return allImageLinks;
  } catch (err) {
    console.error("Unexpected error:", err);
    return [];
  }
}

export default async function Home() {
  const supabase = createSupa();
  // query all artwork
  const { data: artworks } = await supabase.from("artworks").select();
  // query all images
  // Fetch images for each artwork concurrently
  const artworksWithImages = await Promise.all(
    artworks.map(async (artwork: any) => {
      const images = await getImages(supabase, artwork.folder_path);
      return { ...artwork, images };
    })
  );
  // Component
  return (
    <div className='grid lg:grid-cols-3 md:grid-cols-2 place-items-center gap-5 pt-5'>
      {
        artworksWithImages.map((artwork: any) => (
          <Link href={`/${artwork.folder_path}`} key={artwork.id} className='w-2/3 rounded group'>
            <Image 
            className='w-full h-auto rounded-md'
            src={artwork.images[0]} 
            alt='Artwork images' 
            width={100} 
            height={100} />
            <h1 className='text-2xl font-bold uppercase text-muted group-hover:text-muted-foreground transition-all'>{artwork.title}</h1>
          </Link>
        ))
      }
    </div>
  );
}
