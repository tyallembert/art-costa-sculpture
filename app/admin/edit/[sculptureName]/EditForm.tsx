'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { updateArtwork, deleteArtwork } from './actions';
import ImageGrid from '../../../../components/ImageGrid';
import { Save, Trash2, Calendar, FileText, Type } from 'lucide-react';

type Artwork = {
  id: number;
  title: string;
  description?: string;
  year?: string;
  folder_path: string;
  images?: string[];
  image_captions?: Record<string, string>;
};

export default function EditForm({ artwork }: { artwork: Artwork }) {
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const [isPending, startTransition] = useTransition();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleSubmit(formData: FormData) {
    setStatus({ type: null, message: '' });
    const toastId = toast.loading('Saving changes…');

    startTransition(async () => {
      const result = await updateArtwork(formData);
      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        toast.success('Changes saved', { id: toastId });
      } else {
        setStatus({ type: 'error', message: result.message });
        toast.error('Save failed', { id: toastId, description: result.message });
      }
    });
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this artwork and all its images? This cannot be undone.'
    );
    if (!confirmed) return;

    setIsDeleting(true);
    const toastId = toast.loading('Deleting project…');
    const result = await deleteArtwork(
      String(artwork.id),
      artwork.folder_path,
      artwork.images || []
    );

    if (result.success) {
      setStatus({ type: 'success', message: 'Artwork deleted successfully.' });
      toast.success('Project deleted', { id: toastId });
      window.location.href = '/admin';
    } else {
      setStatus({ type: 'error', message: result.message });
      toast.error('Delete failed', { id: toastId, description: result.message });
      setIsDeleting(false);
    }
  }

  // Format date for input (YYYY-MM-DD)
  const formatDateForInput = (dateString?: string) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toISOString().split('T')[0];
    } catch {
      return '';
    }
  };

  return (
    <form action={handleSubmit} className="space-y-8">
      <input type="hidden" name="id" value={artwork.id} />

      {/* Main content grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left column - Details */}
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-muted-foreground" />
              Project Details
            </h2>

            <div className="space-y-5">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-muted-foreground mb-1.5">
                  Title
                </label>
                <input
                  id="title"
                  name="title"
                  defaultValue={artwork.title}
                  className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                  placeholder="Enter project title"
                />
              </div>

              {/* Year */}
              <div>
                <label htmlFor="year" className="block text-sm font-medium text-muted-foreground mb-1.5">
                  Year Completed
                </label>
                <input
                  id="year"
                  name="year"
                  type="date"
                  defaultValue={formatDateForInput(artwork.year)}
                  className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Only the year will be displayed on the public page
                </p>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-muted-foreground mb-1.5">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  defaultValue={artwork.description || ''}
                  rows={6}
                  className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none"
                  placeholder="Describe the artwork..."
                />
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all disabled:opacity-70 font-medium"
              >
                {isPending ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Changes
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-md hover:bg-red-700 transition-all disabled:opacity-70 font-medium"
              >
                {isDeleting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" />
                    Delete Project
                  </>
                )}
              </button>
            </div>

            {status.type && (
              <div
                className={`mt-4 p-3 rounded-md text-sm ${
                  status.type === 'success'
                    ? 'bg-green-500/10 text-green-500 border border-green-500/20'
                    : 'bg-red-500/10 text-red-500 border border-red-500/20'
                }`}
              >
                {status.message}
              </div>
            )}
          </div>

        </div>

        {/* Right column - Images */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <ImageGrid
            folderPath={artwork.folder_path}
            images={artwork.images || []}
            captions={artwork.image_captions ?? {}}
          />
          <p className="text-xs text-muted-foreground mt-3">
            Captions appear under each photo on the public page. Click Save Changes to save them.
          </p>

          {/* Folder path info */}
          <div className="mt-6 pt-4 border-t border-border text-sm text-muted-foreground">
            <span className="font-medium">Folder Path:</span>{' '}
            <code className="bg-muted px-1.5 py-0.5 rounded text-xs">{artwork.folder_path}</code>
          </div>
        </div>
      </div>
    </form>
  );
}
