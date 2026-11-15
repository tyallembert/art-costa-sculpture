import { createClient } from '@/utils/supabase/server';
import Link from 'next/link';
import EditForm from './EditForm';
import { ArrowLeft } from 'lucide-react';

type Props = {
  params: Promise<{ sculptureName: string }>;
};

export default async function EditPage({ params }: Props) {
  const { sculptureName } = await params;
  const supabase = await createClient();

  // Fetch single artwork
  const { data: artwork, error } = await supabase
    .from('artworks')
    .select()
    .eq('folder_path', sculptureName)
    .single();

  if (error || !artwork) {
    return (
      <div className="p-8">
        <div className="max-w-md mx-auto bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center">
          <p className="text-red-500 font-medium">Failed to load artwork</p>
          <p className="text-red-400 text-sm mt-1">{error?.message || 'Artwork not found'}</p>
          <Link
            href="/admin"
            className="inline-block mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition"
          >
            Back to Projects
          </Link>
        </div>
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
    images
      ?.filter((img) => !img.name.startsWith('.'))
      ?.map((img) => {
        const { data } = supabase.storage
          .from('sculpture-images')
          .getPublicUrl(`${artwork.folder_path}/${img.name}`);
        return data.publicUrl;
      }) ?? [];

  const serializableArtwork = {
    id: artwork.id,
    title: artwork.title,
    description: artwork.description,
    year: artwork.year,
    folder_path: artwork.folder_path,
    images: imageUrls,
    image_captions: (artwork.image_captions ?? {}) as Record<string, string>,
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
        <div>
          <h1 className="text-3xl font-bold">Edit Project</h1>
          <p className="text-muted-foreground mt-1">
            Editing <span className="font-medium text-foreground">{artwork.title}</span>
          </p>
        </div>

        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-md hover:bg-muted transition"
        >
          <ArrowLeft className="w-4 h-4" />
          All Projects
        </Link>
      </div>

      {/* Edit Form */}
      <EditForm artwork={serializableArtwork} />
    </div>
  );
}
