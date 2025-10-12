import React from 'react';
import { createClient } from '@/utils/supabase/server';
import ExhibitionContent from '@/components/ExhibitionContent';
import Head from 'next/head';
import { Exhibition } from '@/types/exhibitions';

async function ExhibitionsPage() {
  const supabase = await createClient();
  const { data } = await supabase.from("exhibitions").select()
  const vtExhibitions: Exhibition[] = data?.filter(
    (exhibition) => exhibition.location.includes("VT")
  ) || [];
  
  const otherExhibitions: Exhibition[] = data?.filter(
    (exhibition) => !exhibition.location.includes("VT")
  ) || [];
  return (
    <>
    <Head>
    <title>Art Costa Exhibitions | Cardboard Sculptures on Display</title>
        <meta name="description" content="View Art Costa's cardboard sculptures in exhibitions worldwide. Discover upcoming events, past shows, and locations to see his sustainable sculptures." />
        <meta name="keywords" content="Art Costa exhibitions, cardboard sculpture shows, art exhibitions, sustainable art" />
        <meta property="og:title" content="Art Costa Exhibitions | Cardboard Sculptures on Display" />
        <meta property="og:description" content="Discover Art Costa's cardboard sculptures at exhibitions near you. Upcoming shows, past events, and opportunities to experience eco-friendly art." />
        <meta property="og:url" content="https://artcostasculpture.com/exhibitions" />
    </Head>
    <div className='w-[80%] m-auto'>
      <h1 className='text-4xl mt-10'>California Exhibitions</h1>
      <p className='mb-10'>1985 - 1995</p>
      <ExhibitionContent exhibitions={otherExhibitions} />
      <h1 className='text-4xl mt-10'>Vermont Exhibitions</h1>
      <p className='mb-10'>1995 - Present</p>
      <ExhibitionContent exhibitions={vtExhibitions} />
    </div>
    </>
  )
}

export default ExhibitionsPage