import React from 'react';
import ExhibitionContent from '@/components/ExhibitionContent';
import { Exhibition } from '@/types/exhibitions';
import { Metadata } from 'next';
import { getAllExhibitions } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Art Exhibitions in Vermont | Art Costa Cardboard Sculptures',
  description:
    "See Art Costa's cardboard sculptures on display at galleries and exhibitions in Vermont and beyond. View past shows in Putney, Burlington, and galleries throughout New England.",
  keywords: [
    'Art Costa exhibitions',
    'Vermont art exhibitions',
    'Vermont gallery shows',
    'sculpture exhibitions Vermont',
    'Putney art gallery',
    'New England art shows',
    'cardboard sculpture shows',
    'sustainable art exhibitions',
    'Vermont museum exhibitions',
    'contemporary art Vermont',
  ],
  alternates: {
    canonical: 'https://www.artcostasculpture.com/exhibitions',
  },
  openGraph: {
    title: 'Art Costa Exhibitions | Vermont Sculpture Shows',
    description:
      "View Art Costa's cardboard sculptures at exhibitions throughout Vermont and New England. Past shows and gallery appearances.",
    url: 'https://www.artcostasculpture.com/exhibitions',
    siteName: 'Art Costa Sculpture',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Art Costa Exhibitions | Vermont Art Shows',
    description: 'See where Art Costa cardboard sculptures have been exhibited in Vermont and beyond.',
    images: ['/og-image.jpg'],
  },
};

async function ExhibitionsPage() {
  const data = await getAllExhibitions();

  const vtExhibitions: Exhibition[] =
    data?.filter((exhibition) => exhibition.location.includes('VT')) || [];

  const otherExhibitions: Exhibition[] =
    data?.filter((exhibition) => !exhibition.location.includes('VT')) || [];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Page header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Exhibitions</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A timeline of Art Costa&apos;s cardboard sculptures on display across galleries and venues
        </p>
      </div>

      {/* Vermont Section */}
      <section className="mb-20">
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-border" />
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-semibold">Vermont</h2>
            <p className="text-sm text-muted-foreground mt-1">1995 - Present</p>
          </div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-border to-border" />
        </div>
        <ExhibitionContent exhibitions={vtExhibitions} />
      </section>

      {/* California Section */}
      <section>
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-border" />
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-semibold">California</h2>
            <p className="text-sm text-muted-foreground mt-1">1985 - 1995</p>
          </div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-border to-border" />
        </div>
        <ExhibitionContent exhibitions={otherExhibitions} />
      </section>
    </div>
  );
}

export default ExhibitionsPage;
