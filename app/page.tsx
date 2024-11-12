import { supabase } from '@/utils/supabase/server';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

async function getImages(folderName: string) {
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
    const allImageLinks = images.map((image: SupabaseImage) => {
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
  // query all artwork
  const { data: artworks } = await supabase.from("artworks").select();
  // query all images
  // Fetch images for each artwork concurrently
  const artworksWithImages = await Promise.all(
    artworks!.map(async (artwork: Artwork) => {
      const images = await getImages(artwork.folder_path);
      return { ...artwork, images };
    })
  );
  // Component
  return (
    <>
    <Head>
      <title>Art Costa | Unique Cardboard Sculptures & Eco-Friendly Art</title>
      <meta name="description" content="Explore Art Costa's innovative cardboard sculptures, crafted from recycled materials. Discover unique, eco-friendly art pieces that transform cardboard into stunning, sustainable sculptures." />
      <meta name="keywords" content="Art Costa, cardboard sculptures, eco-friendly art, sustainable art" />
      <meta property="og:title" content="Art Costa | Unique Cardboard Sculptures & Eco-Friendly Art" />
      <meta property="og:description" content="Explore Art Costa's unique cardboard sculptures. Sustainable art made from recycled materials, crafted into beautiful, eco-friendly sculptures." />
      <meta property="og:url" content="https://www.artcostasculpture.com/" />
    </Head>
    <div className='columns-1 md:columns-2 lg:columns-3 gap-3 mx-10 z-1'>
      {
        artworksWithImages.map((artwork: Artwork) => (
          <Link href={`/${artwork.folder_path}`} key={artwork.id} className='relative w-full group'>
            <Image 
            className='w-full mb-3 h-auto rounded-md md:opacity-85 group-hover:opacity-100 transition-opacity'
            src={artwork.images[0]} 
            alt='Artwork images' 
            width={100} 
            height={100} />
            <h1 className='absolute text-secondary bottom-0 left-1 text-3xl font-black uppercase group-hover:text-4xl transition-all drop-shadow-sm'>{artwork.title}</h1>
          </Link>
        ))
      }
    </div>
    </>
  );
}
