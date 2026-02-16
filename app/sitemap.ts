import { MetadataRoute } from 'next'
import { getAllArtworks } from '@/lib/data'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.artcostasculpture.com'

  // Get all artworks for dynamic sculpture pages
  const artworks = await getAllArtworks()

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/exhibitions`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ]

  // Dynamic sculpture pages
  const sculpturePages: MetadataRoute.Sitemap = artworks?.map((artwork) => ({
    url: `${baseUrl}/${artwork.folder_path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  })) || []

  return [...staticPages, ...sculpturePages]
}
