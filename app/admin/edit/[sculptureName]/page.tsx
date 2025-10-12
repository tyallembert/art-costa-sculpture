'use server';

import { createClient } from '@/utils/supabase/server';
import Link from 'next/link';
import EditForm from './EditForm';

export default async function EditPage({ params }: { params: { sculptureName: string } }) {
  const supabase = await createClient();

  // Fetch single artwork
  const { data: artwork, error } = await supabase
    .from('artworks')
    .select()
    .eq('folder_path', params.sculptureName)
    .single();

  if (error || !artwork) {
    return (
      <div className="p-8 text-red-500">
        Failed to load artwork: {error?.message || 'Unknown error'}
      </div>
    );
  }

  // Fetch images for that artwork
  const { data: images, error: imgError } = await supabase.storage
    .from('sculpture-images')
    .list(artwork.folder_path, { sortBy: { column: 'name', order: 'asc' } });

  if (imgError) {
    console.error('Error fetching images:', imgError);
  }

  const imageUrls =
    images?.map((img) => {
      const { data } = supabase.storage
        .from('sculpture-images')
        .getPublicUrl(`${artwork.folder_path}/${img.name}`);
      return data.publicUrl;
    }) ?? [];

  const serializableArtwork = JSON.parse(
    JSON.stringify({
      ...artwork,
      images: imageUrls,
    })
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8 border-b border-foreground/10 pb-4">
        <div>
          <h1 className="text-3xl font-semibold text-primary mb-1">
            Edit Project
          </h1>
          <p className="text-muted-foreground text-sm">
            Update details, images, and metadata for{' '}
            <span className="font-medium text-foreground">{artwork.title}</span>.
          </p>
        </div>

        <Link
          href="/admin"
          className="px-4 py-2 bg-primary text-background rounded-md hover:bg-primary/80 active:bg-primary/70 transition-all shadow-sm hover:shadow-md"
        >
          ← All Projects
        </Link>
      </div>

      {/* Edit Form */}
      <EditForm artwork={serializableArtwork} />
    </div>
  );
}
