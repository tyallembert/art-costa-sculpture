import Image from 'next/image';
import React from 'react';
import type { Metadata } from 'next';
import { getAboutContent } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Art Costa | Vermont Cardboard Sculptor in Putney, VT',
  description:
    'Meet Art Costa, a Vermont-based sculptor creating stunning cardboard art in Putney, VT. Learn about his journey from California to Vermont, his sustainable art philosophy, and his commitment to eco-friendly sculpture.',
  keywords: [
    'Art Costa',
    'Art Costa biography',
    'Vermont sculptor',
    'Vermont artist biography',
    'Putney Vermont artist',
    'cardboard sculptor',
    'sustainable artist Vermont',
    'eco-friendly artist',
    'recycled materials artist',
    'New England sculptor',
    'Vermont art studio',
  ],
  alternates: {
    canonical: 'https://www.artcostasculpture.com/about',
  },
  openGraph: {
    title: 'About Art Costa | Vermont Cardboard Sculptor',
    description:
      'Meet Art Costa, a Vermont-based artist transforming recycled cardboard into stunning sculptures from his studio in Putney, VT.',
    url: 'https://www.artcostasculpture.com/about',
    siteName: 'Art Costa Sculpture',
    type: 'profile',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Art Costa | Vermont Sculptor',
    description: 'Meet Vermont cardboard sculptor Art Costa and discover his sustainable art journey.',
    images: ['/og-image.jpg'],
  },
};

export default async function AboutPage() {
  const content = await getAboutContent();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  // Build full image URLs
  const heroImage = content.hero_image_url.startsWith('http')
    ? content.hero_image_url
    : `${supabaseUrl}${content.hero_image_url}`;

  const secondaryImage = content.secondary_image_url.startsWith('http')
    ? content.secondary_image_url
    : `${supabaseUrl}${content.secondary_image_url}`;

  return (
    <div className="w-full">
      <section className="w-full relative">
        <div className="w-full h-[30vh] md:h-[50vh] lg:h-[80vh] bg-slate-300 overflow-clip rounded-lg">
          <Image
            className="w-full h-auto -translate-y-20"
            src={heroImage}
            alt="Art Costa sitting in studio"
            width={1500}
            height={100}
            priority
          />
        </div>
        <h1 className="absolute bottom-0 right-10 p-0 m-0 text-4xl md:text-6xl font-semibold text-white drop-shadow-md">
          Cardboard Studio
        </h1>
      </section>

      <section className="flex flex-col gap-5 lg:flex-row justify-around items-center my-10 w-full md:w-[80%] m-auto p-5">
        <div className="grid gap-5 w-full lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-semibold my-2">{content.title}</h2>
          {content.bio_paragraphs.map((paragraph, index) => (
            <p key={index} className="indent-5 text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="w-full lg:w-1/3">
          <Image
            className="w-full h-auto rounded-md"
            src={secondaryImage}
            alt="Art Costa studio sign"
            width={800}
            height={100}
          />
        </div>
      </section>
    </div>
  );
}
