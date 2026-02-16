import React from 'react';
import ExhibitionContent from '@/components/ExhibitionContent';
import { Exhibition } from '@/types/exhibitions';
import { Metadata } from 'next';
import { getAllExhibitions } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Art Costa Exhibitions | Cardboard Sculptures on Display',
  description:
    "View Art Costa's cardboard sculptures in exhibitions worldwide. Discover upcoming events, past shows, and locations to see his sustainable sculptures.",
  keywords: ['Art Costa exhibitions', 'cardboard sculpture shows', 'art exhibitions', 'sustainable art'],
  openGraph: {
    title: 'Art Costa Exhibitions | Cardboard Sculptures on Display',
    description:
      "Discover Art Costa's cardboard sculptures at exhibitions near you. Upcoming shows, past events, and opportunities to experience eco-friendly art.",
    url: 'https://artcostasculpture.com/exhibitions',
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
