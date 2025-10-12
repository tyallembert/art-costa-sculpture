'use client';

import { useState, useTransition } from 'react';
import { updateArtwork, deleteArtwork } from './actions';
import ImageGrid from '../../../../components/ImageGrid';

export default function EditForm({ artwork }: { artwork: any }) {
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const [isPending, startTransition] = useTransition();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleSubmit(formData: FormData) {
    setStatus({ type: null, message: '' });

    startTransition(async () => {
      const result = await updateArtwork(formData);
      if (result.success) {
        setStatus({ type: 'success', message: result.message });
      } else {
        setStatus({ type: 'error', message: result.message });
      }
    });
  }

  async function handleDelete() {
    const confirmed = window.confirm('Are you sure you want to delete this artwork and its images?');
    if (!confirmed) return;

    setIsDeleting(true);
    const result = await deleteArtwork(artwork.id, artwork.folder_path, artwork.images || []);

    if (result.success) {
      setStatus({ type: 'success', message: 'Artwork deleted successfully.' });
      // Optionally, redirect or refresh after deletion
      window.location.href = '/admin';
    } else {
      setStatus({ type: 'error', message: result.message });
      setIsDeleting(false);
    }
  }

  return (
    <form
      action={handleSubmit}
      className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 bg-card border border-border rounded-xl p-6 shadow-sm"
    >
      <input type="hidden" name="id" value={artwork.id} />

      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm text-muted-foreground">
            Title
          </label>
          <input
            id="title"
            name="title"
            defaultValue={artwork.title}
            className="w-full mt-1 p-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm text-muted-foreground">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            defaultValue={artwork.description || ''}
            rows={5}
            className="w-full mt-1 p-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 bg-primary text-background rounded-md hover:bg-primary/80 transition-all disabled:opacity-70"
          >
            {isPending ? 'Saving...' : 'Save Changes'}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="px-4 py-2 bg-red-600 text-background rounded-md hover:bg-red-700 transition-all disabled:opacity-70"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>

        {status.type && (
          <p
            className={`mt-2 text-sm ${
              status.type === 'success' ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {status.message}
          </p>
        )}
      </div>

      {/* Image grid */}
      <ImageGrid folderPath={artwork.folder_path} images={artwork.images || []} />
    </form>
  );
}
