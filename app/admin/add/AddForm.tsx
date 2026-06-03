'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { createArtwork } from './actions';
import ImageGrid from '../../../components/ImageGrid';
import { Save, FileText, Plus } from 'lucide-react';

export default function AddForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState('');
  const [folderPath, setFolderPath] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  // Automatically create folder path from title
  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setTitle(value);
    const slug = value
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');
    setFolderPath(slug);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ type: null, message: '' });

    if (!title || !folderPath) {
      setStatus({ type: 'error', message: 'Please enter a title' });
      toast.error('Please enter a title');
      return;
    }

    setLoading(true);
    const toastId = toast.loading('Creating project…');
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('year', year);
      formData.append('folder_path', folderPath);

      const result = await createArtwork(formData);

      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        toast.success('Project created', {
          id: toastId,
          description: 'Redirecting to the edit page…',
        });
        // Redirect to edit page after short delay
        setTimeout(() => {
          window.location.href = `/admin/edit/${folderPath}`;
        }, 1000);
      } else {
        setStatus({ type: 'error', message: result.message });
        toast.error('Could not create project', {
          id: toastId,
          description: result.message,
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: 'Error saving artwork' });
      toast.error('Could not create project', { id: toastId });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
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
                  type="text"
                  value={title}
                  onChange={handleTitleChange}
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
                  type="date"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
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
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none"
                  placeholder="Describe the artwork..."
                />
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <button
              type="submit"
              disabled={loading || !title}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all disabled:opacity-70 font-medium"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Create Project
                </>
              )}
            </button>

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
          {folderPath ? (
            <>
              <ImageGrid folderPath={folderPath} images={images} setImages={setImages} />

              {/* Folder path info */}
              <div className="mt-6 pt-4 border-t border-border text-sm text-muted-foreground">
                <span className="font-medium">Folder Path:</span>{' '}
                <code className="bg-muted px-1.5 py-0.5 rounded text-xs">{folderPath}</code>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-muted-foreground/50" />
              </div>
              <p className="text-muted-foreground font-medium">Enter a title first</p>
              <p className="text-sm text-muted-foreground/70 mt-1">
                The folder path will be generated from the title
              </p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
