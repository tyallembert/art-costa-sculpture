'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { createClient } from '@/utils/supabase/client';
import { uploadArtworkImage, deleteArtworkImage } from '@/app/admin/actions';
import { Upload, Trash2, AlertCircle, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import { imageFilename } from '@/lib/utils';

type ImageError = {
  filename: string;
  message: string;
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ImageGrid({
  folderPath,
  images = [],
  setImages,
  captions,
}: {
  folderPath: string;
  images?: string[];
  setImages?: (urls: string[]) => void;
  // When provided, each image gets a caption input named `caption:<filename>`,
  // submitted with the surrounding form.
  captions?: Record<string, string>;
}) {
  const [currentImages, setCurrentImages] = useState(images);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadErrors, setUploadErrors] = useState<ImageError[]>([]);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [imageSizes, setImageSizes] = useState<Record<string, number>>({});
  const supabase = createClient();

  // Keep local images in sync when parent changes
  useEffect(() => {
    setCurrentImages(images);
  }, [images]);

  const fetchImageSizes = useCallback(async () => {
    if (!folderPath) return;
    const { data: list, error } = await supabase.storage
      .from('sculpture-images')
      .list(folderPath, { sortBy: { column: 'name', order: 'asc' } });

    if (error || !list) return;

    const sizes: Record<string, number> = {};
    for (const item of list) {
      if (item.name.startsWith('.')) continue;
      const size = (item.metadata as { size?: number } | null)?.size;
      if (size == null) continue;
      const { data } = supabase.storage
        .from('sculpture-images')
        .getPublicUrl(`${folderPath}/${item.name}`);
      sizes[data.publicUrl] = size;
    }
    setImageSizes(sizes);
  }, [folderPath, supabase]);

  useEffect(() => {
    fetchImageSizes();
  }, [fetchImageSizes]);

  function updateImages(urls: string[]) {
    setCurrentImages(urls);
    if (setImages) setImages(urls);
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files?.length) return;

    setIsUploading(true);
    setUploadErrors([]);
    const errors: ImageError[] = [];
    let succeeded = 0;

    const total = files.length;
    const uploadToastId = toast.loading(
      total === 1 ? 'Uploading image…' : `Uploading ${total} images…`
    );

    for (const file of files as unknown as File[]) {
      // Validate file type
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        errors.push({
          filename: file.name,
          message: `Invalid file type. Allowed: JPG, PNG, GIF, WebP`,
        });
        continue;
      }

      // Validate file size (max 10MB)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        errors.push({
          filename: file.name,
          message: `File too large. Maximum size is 10MB`,
        });
        continue;
      }

      // Sanitize filename
      const sanitizedName = file.name
        .toLowerCase()
        .replace(/[^a-z0-9.-]/g, '-')
        .replace(/-+/g, '-');

      try {
        const fd = new FormData();
        fd.append('folder_path', folderPath);
        fd.append('file', file, sanitizedName);

        const result = await uploadArtworkImage(fd);

        if (!result.success) {
          errors.push({ filename: file.name, message: result.message });
        } else {
          succeeded++;
        }
      } catch (err: any) {
        console.error('Unexpected upload error:', err);
        errors.push({
          filename: file.name,
          message: err.message?.includes('network')
            ? 'Network error. Check your connection'
            : 'Unexpected error occurred',
        });
      }
    }

    setUploadErrors(errors);

    // Refresh image list
    try {
      const { data: list, error: listError } = await supabase.storage
        .from('sculpture-images')
        .list(folderPath, { sortBy: { column: 'name', order: 'asc' } });

      if (listError) {
        console.error('Error refreshing image list:', listError);
      } else {
        const filtered = list?.filter((i) => !i.name.startsWith('.')) ?? [];
        const urls: string[] = [];
        const sizes: Record<string, number> = {};
        for (const item of filtered) {
          const { data } = supabase.storage
            .from('sculpture-images')
            .getPublicUrl(`${folderPath}/${item.name}`);
          urls.push(data.publicUrl);
          const size = (item.metadata as { size?: number } | null)?.size;
          if (size != null) sizes[data.publicUrl] = size;
        }

        updateImages(urls);
        setImageSizes(sizes);
      }
    } catch (err) {
      console.error('Error refreshing images:', err);
    }

    setIsUploading(false);
    // Reset file input
    e.target.value = '';

    if (succeeded > 0 && errors.length === 0) {
      toast.success(
        succeeded === 1 ? 'Image uploaded' : `${succeeded} images uploaded`,
        { id: uploadToastId }
      );
    } else if (succeeded > 0 && errors.length > 0) {
      toast.warning(
        `${succeeded} uploaded, ${errors.length} failed`,
        { id: uploadToastId, description: 'See details below the upload area.' }
      );
    } else {
      toast.error(
        errors.length === 1 ? 'Upload failed' : `${errors.length} uploads failed`,
        { id: uploadToastId, description: errors[0]?.message }
      );
    }
  }

  async function handleDelete(url: string) {
    const filename = url.split('/').pop();
    if (!filename) {
      setDeleteError('Could not determine filename to delete');
      toast.error('Could not determine filename to delete');
      return;
    }

    setDeleteError(null);
    const deleteToastId = toast.loading('Deleting image…');

    try {
      const result = await deleteArtworkImage(folderPath, filename);

      if (!result.success) {
        console.error('Delete error:', result.message);
        setDeleteError(result.message ?? 'Failed to delete image');
        toast.error('Delete failed', {
          id: deleteToastId,
          description: result.message,
        });
        return;
      }

      const newImages = currentImages.filter((img) => img !== url);
      updateImages(newImages);
      toast.success('Image deleted', { id: deleteToastId });
    } catch (err: any) {
      console.error('Unexpected delete error:', err);
      toast.error('Delete failed', {
        id: deleteToastId,
        description: err.message?.includes('network')
          ? 'Network error. Please check your connection'
          : 'Unexpected error',
      });
      setDeleteError(
        err.message?.includes('network')
          ? 'Network error. Please check your connection'
          : 'Unexpected error occurred while deleting'
      );
    }
  }

  if (!folderPath) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
          <ImageIcon className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <p className="text-muted-foreground font-medium">No folder path</p>
        <p className="text-sm text-muted-foreground/70 mt-1">
          Enter a title first to enable image uploads
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-lg flex items-center gap-2">
        <ImageIcon className="w-5 h-5 text-muted-foreground" />
        Images
        {currentImages.length > 0 && (
          <span className="text-sm font-normal text-muted-foreground">
            ({currentImages.length})
          </span>
        )}
      </h2>

      {/* Error displays */}
      {uploadErrors.length > 0 && (
        <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20">
          <div className="flex items-start gap-2 text-red-500">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium">Some files failed to upload:</p>
              <ul className="mt-1 space-y-1">
                {uploadErrors.map((err, i) => (
                  <li key={i}>
                    <span className="font-medium">{err.filename}:</span> {err.message}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {deleteError && (
        <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20">
          <div className="flex items-center gap-2 text-red-500 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {deleteError}
          </div>
        </div>
      )}

      {/* Image grid */}
      {currentImages.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {currentImages.map((image, index) => (
            <div key={image}>
              <div className="relative group rounded-lg overflow-hidden bg-muted">
                <Image
                  src={image}
                  alt={`Image ${index + 1}`}
                  width={400}
                  height={400}
                  className="object-cover w-full aspect-square"
                />
                <button
                  type="button"
                  onClick={() => handleDelete(image)}
                  className="absolute top-2 right-2 p-1.5 rounded-md bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  title="Delete image"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {imageSizes[image] != null && (
                  <span className="absolute bottom-2 left-2 px-1.5 py-0.5 text-[10px] font-medium text-white bg-black/60 backdrop-blur-sm rounded">
                    {formatBytes(imageSizes[image])}
                  </span>
                )}
              </div>
              {captions && (
                <input
                  name={`caption:${imageFilename(image)}`}
                  defaultValue={captions[imageFilename(image)] ?? ''}
                  maxLength={200}
                  placeholder="Piece name"
                  aria-label={`Caption for image ${index + 1}`}
                  className="mt-1.5 w-full px-2 py-1 text-xs rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-border rounded-lg">
          <ImageIcon className="w-12 h-12 text-muted-foreground/30 mb-3" />
          <p className="text-muted-foreground">No images yet</p>
          <p className="text-sm text-muted-foreground/70">Upload images below</p>
        </div>
      )}

      {/* Upload input */}
      <label className="block">
        <div
          className={`flex items-center justify-center gap-2 p-4 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition ${
            isUploading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isUploading ? (
            <>
              <span className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
              <span className="text-muted-foreground">Uploading...</span>
            </>
          ) : (
            <>
              <Upload className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground">Click to upload images</span>
            </>
          )}
        </div>
        <input
          type="file"
          multiple
          accept="image/jpeg,image/png,image/gif,image/webp"
          onChange={handleUpload}
          disabled={isUploading}
          className="hidden"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Supports JPG, PNG, GIF, WebP. Max 10MB per file.
        </p>
      </label>
    </div>
  );
}
