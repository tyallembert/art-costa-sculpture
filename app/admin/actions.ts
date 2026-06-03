'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidateTag } from 'next/cache';

type ActionResult = {
  success: boolean;
  message?: string;
};

type UploadResult =
  | { success: true; url: string }
  | { success: false; message: string };

const STORAGE_BUCKET = 'sculpture-images';
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

function sanitizeSegment(input: string): string {
  return input.replace(/[^a-zA-Z0-9._\-/]/g, '');
}

function sanitizeFilename(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9.\-]/g, '-')
    .replace(/-+/g, '-');
}

export async function uploadArtworkImage(formData: FormData): Promise<UploadResult> {
  const file = formData.get('file');
  const rawFolderPath = formData.get('folder_path');

  if (!(file instanceof File)) {
    return { success: false, message: 'No file provided.' };
  }
  if (typeof rawFolderPath !== 'string' || !rawFolderPath.trim()) {
    return { success: false, message: 'Missing folder path.' };
  }

  const folderPath = sanitizeSegment(rawFolderPath.trim());
  if (!folderPath) {
    return { success: false, message: 'Invalid folder path.' };
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return { success: false, message: 'Invalid file type. Allowed: JPG, PNG, GIF, WebP.' };
  }
  if (file.size > MAX_FILE_BYTES) {
    return { success: false, message: 'File too large. Maximum size is 10MB.' };
  }

  try {
    const supabase = await createClient();

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData?.user) {
      return { success: false, message: 'Not authenticated.' };
    }

    const filename = sanitizeFilename(file.name);
    const objectPath = `${folderPath}/${filename}`;

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(objectPath, file, { upsert: true, contentType: file.type });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return { success: false, message: uploadError.message || 'Failed to upload.' };
    }

    const { data: publicUrlData } = supabase.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(objectPath);

    revalidateTag('images', 'max');
    return { success: true, url: publicUrlData.publicUrl };
  } catch (err: any) {
    console.error('Unexpected upload error:', err);
    return { success: false, message: err.message || 'Unexpected error.' };
  }
}

export async function deleteArtworkImage(
  folderPath: string,
  filename: string
): Promise<ActionResult> {
  const safeFolder = sanitizeSegment(folderPath.trim());
  const safeFilename = sanitizeFilename(filename);
  if (!safeFolder || !safeFilename) {
    return { success: false, message: 'Invalid path.' };
  }

  try {
    const supabase = await createClient();

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData?.user) {
      return { success: false, message: 'Not authenticated.' };
    }

    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .remove([`${safeFolder}/${safeFilename}`]);

    if (error) {
      console.error('Delete error:', error);
      return { success: false, message: error.message || 'Failed to delete.' };
    }

    revalidateTag('images', 'max');
    return { success: true };
  } catch (err: any) {
    console.error('Unexpected delete error:', err);
    return { success: false, message: err.message || 'Unexpected error.' };
  }
}

export async function reorderArtworks(
  orderedIds: Array<string | number>
): Promise<ActionResult> {
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    return { success: false, message: 'No artwork order provided.' };
  }

  try {
    const supabase = await createClient();

    const updates = orderedIds.map((id, index) =>
      supabase
        .from('artworks')
        .update({ display_order: index + 1 })
        .eq('id', id)
    );

    const results = await Promise.all(updates);
    const failed = results.find((r) => r.error);

    if (failed?.error) {
      console.error('Error reordering artworks:', failed.error);
      return { success: false, message: failed.error.message };
    }

    revalidateTag('artworks', 'max');
    return { success: true };
  } catch (err: any) {
    console.error('Unexpected error reordering artworks:', err);
    return { success: false, message: err.message || 'Unexpected error' };
  }
}
