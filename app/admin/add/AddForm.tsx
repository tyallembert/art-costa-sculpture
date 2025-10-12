'use client';

import { useState } from 'react';
import { createArtwork } from './actions';
import ImageGrid from '../../../components/ImageGrid';

export default function AddForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [year, setYear] = useState('');
  const [folderPath, setFolderPath] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Automatically create folder path from title
  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setTitle(value);
    const slug = value
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-') // spaces → hyphens
      .replace(/[^a-z0-9-]/g, ''); // remove any special characters
    setFolderPath(slug);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !description || !year) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('year', year);
      formData.append('folder_path', folderPath);
      
      await createArtwork(formData);
      alert('Artwork added!');
      setTitle('');
      setDescription('');
      setYear('');
      setFolderPath('');
      setImages([]);
    } catch (err) {
      console.error(err);
      alert('Error saving artwork');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto bg-card border border-border rounded-xl p-6 shadow-sm">
      <div>
        <label className="block font-medium text-foreground">Title</label>
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          className="w-full border border-input rounded-md px-3 py-2 mt-1 bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
          placeholder="Sculpture title"
        />
        {folderPath && (
          <p className="text-sm text-muted-foreground mt-1">
            Image Folder path: <span className="font-mono">{folderPath}</span>
          </p>
        )}
      </div>

      <div>
        <label className="block font-medium text-foreground">Year</label>
        <input
          type="text"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="w-full border border-input rounded-md px-3 py-2 mt-1 bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
          placeholder="2024"
        />
      </div>

      <div>
        <label className="block font-medium text-foreground">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-input rounded-md px-3 py-2 mt-1 h-32 bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none"
          placeholder="Describe the artwork..."
        />
      </div>

      {/* Image Upload Section */}
      {folderPath && (
        <div className="mt-6">
          <ImageGrid folderPath={folderPath} images={images} setImages={setImages} />
        </div>
      )}

      <div className="flex justify-between items-center pt-4">
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 bg-primary text-background rounded-md hover:bg-primary/80 transition-all disabled:opacity-70"
        >
          {loading ? 'Saving...' : 'Save Artwork'}
        </button>
      </div>
    </form>
  );
}
