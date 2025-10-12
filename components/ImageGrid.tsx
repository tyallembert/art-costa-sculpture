'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { createClient } from '@/utils/supabase/client';

export default function ImageGrid({
  folderPath,
  images = [],
  setImages,
}: {
  folderPath: string;
  images?: string[];
  setImages?: (urls: string[]) => void;
}) {
  const [currentImages, setCurrentImages] = useState(images);
  const supabase = createClient();

  // Keep local images in sync when parent changes
  useEffect(() => {
    setCurrentImages(images);
  }, [images]);

  function updateImages(urls: string[]) {
    setCurrentImages(urls);
    if (setImages) setImages(urls);
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;

    for (const file of files as unknown as File[]) {
      const filePath = `${folderPath}/${file.name}`;
      const { error } = await supabase.storage
        .from('sculpture-images')
        .upload(filePath, file, { upsert: true });

      if (error) {
        console.error('Upload error:', error);
        continue;
      }
    }

    // Refresh image list
    const { data: list } = await supabase.storage
      .from('sculpture-images')
      .list(folderPath, { sortBy: { column: 'name', order: 'asc' } });

    const urls =
      list?.map((i) => {
        const { data } = supabase.storage
          .from('sculpture-images')
          .getPublicUrl(`${folderPath}/${i.name}`);
        return data.publicUrl;
      }) ?? [];

    updateImages(urls);
  }

  async function handleDelete(url: string) {
    const filename = url.split('/').pop();
    if (!filename) return;

    const { error } = await supabase.storage
      .from('sculpture-images')
      .remove([`${folderPath}/${filename}`]);

    if (error) {
      console.error('Delete error:', error);
      return;
    }

    const newImages = currentImages.filter((img) => img !== url);
    updateImages(newImages);
  }

  if (!folderPath) {
    return (
      <div className="text-sm text-muted-foreground italic">
        Enter a title first to generate a folder path before uploading images.
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <h2 className="font-medium text-lg mb-2">Images</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {currentImages.map((image, index) => (
          <div key={index} className="relative group rounded-md overflow-hidden">
            <Image
              src={image}
              alt="Artwork"
              width={400}
              height={400}
              className="object-cover w-full h-full rounded-md"
            />
            <button
              type="button"
              onClick={() => handleDelete(image)}
              className="absolute top-2 right-2 px-2 py-1 rounded-md text-sm bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <label className="block mt-4">
        <span className="text-sm text-muted-foreground">Add New Images</span>
        <input
          type="file"
          multiple
          onChange={handleUpload}
          className="block w-full mt-2 text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-secondary file:text-foreground hover:file:bg-secondary/80 cursor-pointer"
        />
      </label>
    </div>
  );
}
