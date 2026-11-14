import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { CalendarCheck } from 'lucide-react';
import { Metadata } from 'next';
import { getArtworkByFolderPath, getImagesForFolder, getArtworkNavList } from '@/lib/data';
import { imageFilename } from '@/lib/utils';

type Props = {
  params: Promise<{ sculptureName: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sculptureName } = await params;
  const artwork = await getArtworkByFolderPath(sculptureName);

  if (!artwork) {
    return {
      title: 'Sculpture Not Found | Art Costa',
    };
  }

  const year = artwork.year ? new Date(artwork.year).getUTCFullYear() : null;
  const yearText = year ? ` (${year})` : '';

  return {
    title: `${artwork.title}${yearText} | Vermont Cardboard Sculpture by Art Costa`,
    description: `${artwork.description} View this unique cardboard sculpture by Vermont artist Art Costa, crafted from recycled materials in Putney, VT.`,
    keywords: [
      artwork.title,
      'Art Costa',
      'cardboard sculpture',
      'Vermont sculpture',
      'Vermont artist',
      'recycled art',
      'sustainable sculpture',
      'Putney Vermont art',
      'contemporary sculpture',
    ],
    alternates: {
      canonical: `https://www.artcostasculpture.com/${artwork.folder_path}`,
    },
    openGraph: {
      title: `${artwork.title} by Art Costa | Vermont Sculpture`,
      description: artwork.description,
      url: `https://www.artcostasculpture.com/${artwork.folder_path}`,
      type: 'article',
      images: ['/og-image.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${artwork.title} | Art Costa Sculpture`,
      description: artwork.description,
      images: ['/og-image.jpg'],
    },
  };
}

async function SculpturePage({ params }: Props) {
  const { sculptureName } = await params;
  const data = await getArtworkByFolderPath(sculptureName);

  if (!data) {
    return <div className="p-5">Artwork not found</div>;
  }

  const images = await getImagesForFolder(data.folder_path);
  const artwork = { ...data, images };
  const allArtworks = await getArtworkNavList();

  // JSON-LD structured data for this specific artwork
  const artworkJsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.title,
    description: artwork.description,
    url: `https://www.artcostasculpture.com/${artwork.folder_path}`,
    image: artwork.images[0] || '/og-image.jpg',
    artform: "Sculpture",
    artMedium: "Recycled Cardboard",
    artworkSurface: "Cardboard",
    creator: {
      "@type": "Person",
      name: "Art Costa",
      url: "https://www.artcostasculpture.com",
      workLocation: {
        "@type": "Place",
        name: "Putney, Vermont",
      },
    },
    ...(artwork.year && {
      dateCreated: new Date(artwork.year).getUTCFullYear().toString(),
    }),
    locationCreated: {
      "@type": "Place",
      name: "Putney, Vermont, USA",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Putney",
        addressRegion: "VT",
        addressCountry: "US",
      },
    },
  };

  return (
    <>
      <Script
        id={`artwork-jsonld-${artwork.folder_path}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artworkJsonLd) }}
      />
      {/* Back Button */}
      <div className="p-5">
        <Link
          href="/work"
          className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to All Projects
        </Link>
      </div>

      <div className="flex flex-col-reverse md:flex-row">
        <div className="grid gap-2 md:w-1/2 p-5">
          {artwork.images.map((image: string, index: number) => {
            const caption = artwork.image_captions?.[imageFilename(image)];
            return (
              <figure key={index}>
                <Image
                  className="w-full rounded-lg"
                  src={image}
                  alt={caption ? `${caption} - ${artwork.title}` : `${artwork.title} - view ${index + 1}`}
                  width={800}
                  height={600}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {caption && (
                  <figcaption className="mt-1.5 mb-2 text-sm text-muted-foreground">
                    {caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>

        <div className="md:sticky md:h-screen md:w-1/2 top-0 p-5 flex flex-col">
          <div className="flex-1">
            <h2 className="font-bold text-2xl md:text-4xl">{artwork.title}</h2>

            {/* Year display - only if it exists and is not null/empty */}
            {artwork.year && (
              <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-muted text-sm text-muted-foreground">
                <CalendarCheck className="w-4 h-4" />
                {new Date(artwork.year).getUTCFullYear()}
              </span>
            )}

            <p className="mt-3">{artwork.description}</p>
          </div>

          {/* Bottom navigation links */}
          <div className="hidden md:flex flex-wrap gap-5 w-full pt-10">
            {allArtworks?.map(
              (art: { title: string; folder_path: string }, index: number) => (
                <Link
                  className={`font-medium hover:text-foreground transition-colors ${
                    art.folder_path === sculptureName
                      ? 'text-muted-foreground'
                      : 'text-muted-foreground/50'
                  }`}
                  key={index}
                  href={`/${art.folder_path}`}
                >
                  {art.title}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default SculpturePage;
