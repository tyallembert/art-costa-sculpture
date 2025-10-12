import React from 'react'
import { createClient } from '@/utils/supabase/server';
import Image from 'next/image';
import Link from 'next/link';
import Head from 'next/head';

type Props = {
    params: {sculptureName: string}
}

async function SculpturePage({params}: Props) {
    // query all artwork
    const supabase = await createClient();
    const { data } = await supabase.from("artworks")
    .select()
    .eq("folder_path", params.sculptureName)
    .single();

    const images = await getImages(data.folder_path);
    const artwork = {...data, images}

    // fetch all atworks titles and links for bottom nav
    const {data: allArtworks} = await supabase.from("artworks")
    .select("title, folder_path")

    async function getImages(folderName: string) {
      try {
        // Fetch all images for the project folder
        const supabase = await createClient();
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
    return (
      <>
      <Head>
        <title>{artwork.title} by Art Costa | Cardboard Sculpture</title>
        <meta name="description" content={artwork.description} />
        <meta property="og:title" content={`${artwork.title} by Art Costa`} />
        <meta property="og:description" content={artwork.description} />
        <meta property="og:url" content={`https://artcostasculpture.com/${artwork.folder_path}`} />
      </Head>
        <div className='flex flex-col-reverse md:flex-row'>
          <div className='grid gap-2 md:w-1/2 p-5'>
          {
              artwork.images.map((image: string, index: number) => (
                  <Image 
                  className='w-full rounded-md'
                  src={image} 
                  alt='sculpture'
                  width={100}
                  height={100}
                  key={index}
                  />
              ))
          }
          </div>
          <div className='md:sticky md:h-screen md:w-1/2 top-0 p-5'>
              <h2 className='font-bold text-2xl md:text-4xl'>{artwork.title}</h2>
              <p>{artwork.description}</p>
              <div className='hidden absolute bottom-0 md:flex flex-wrap gap-5 w-full p-5'>
                  {
                      allArtworks?.map((art: {title:string, folder_path:string}, index: number) => (
                          <Link 
                          className={`font-medium hover:text-foreground transition-colors ${art.folder_path === params.sculptureName ? "text-muted-foreground": "text-muted"}`}
                          key={index} 
                          href={`/${art.folder_path}`}>{art.title}</Link>
                      ))
                  }
              </div>
          </div>
          
      </div>
      </>
    )
}

export default SculpturePage