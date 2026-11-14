'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath, revalidateTag } from 'next/cache';

type ActionResult = {
  success: boolean;
  message: string;
};

export async function updateArtwork(formData: FormData): Promise<ActionResult> {
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const year = formData.get('year') as string;

  // Validation
  if (!id) {
    return { success: false, message: 'Project ID is missing. Please refresh the page and try again.' };
  }

  if (!title || title.trim().length === 0) {
    return { success: false, message: 'Title is required. Please enter a project title.' };
  }

  if (title.length > 200) {
    return { success: false, message: 'Title is too long. Maximum 200 characters allowed.' };
  }

  if (description && description.length > 5000) {
    return { success: false, message: 'Description is too long. Maximum 5000 characters allowed.' };
  }

  // Photo captions arrive as `caption:<filename>` fields. Rebuilding the map from
  // the form drops captions for images that have since been deleted.
  const imageCaptions: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (!key.startsWith('caption:') || typeof value !== 'string') continue;
    const caption = value.trim();
    if (!caption) continue;
    if (caption.length > 200) {
      return { success: false, message: 'A photo caption is too long. Maximum 200 characters allowed.' };
    }
    imageCaptions[key.slice('caption:'.length)] = caption;
  }

  try {
    const supabase = await createClient();

    // Verify the artwork exists
    const { data: existing, error: checkError } = await supabase
      .from('artworks')
      .select('id')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      console.error('Artwork not found:', checkError);
      return {
        success: false,
        message: 'Project not found. It may have been deleted. Please refresh and try again.',
      };
    }

    // Update the artwork
    const { error: updateError } = await supabase
      .from('artworks')
      .update({
        title: title.trim(),
        description: description?.trim() || null,
        year: year || null,
        image_captions: imageCaptions,
      })
      .eq('id', id);

    if (updateError) {
      console.error('Error updating artwork:', updateError);

      // Handle specific database errors
      if (updateError.code === '23505') {
        return { success: false, message: 'A project with this title already exists.' };
      }
      if (updateError.code === '42501') {
        return { success: false, message: 'You do not have permission to edit this project. Please contact an administrator.' };
      }
      if (updateError.code === '23503') {
        return { success: false, message: 'Cannot update: This project has related data that prevents changes.' };
      }

      return { success: false, message: `Failed to update project: ${updateError.message}` };
    }

    // Invalidate artwork cache so changes appear on public pages
    revalidateTag('artworks', 'max');
    revalidatePath('/admin');

    return { success: true, message: 'Project updated successfully!' };
  } catch (err: any) {
    console.error('Unexpected error updating artwork:', err);

    if (err.message?.includes('network')) {
      return { success: false, message: 'Network error. Please check your internet connection and try again.' };
    }
    if (err.message?.includes('timeout')) {
      return { success: false, message: 'Request timed out. Please try again.' };
    }

    return { success: false, message: 'An unexpected error occurred while saving. Please try again.' };
  }
}

export async function deleteArtwork(
  id: string,
  folderPath: string,
  images: string[]
): Promise<ActionResult> {
  // Validation
  if (!id) {
    return { success: false, message: 'Project ID is missing. Please refresh the page and try again.' };
  }

  if (!folderPath) {
    return { success: false, message: 'Folder path is missing. Unable to delete associated images.' };
  }

  try {
    const supabase = await createClient();

    // Verify the artwork exists before attempting to delete
    const { data: existing, error: checkError } = await supabase
      .from('artworks')
      .select('id, title')
      .eq('id', id)
      .single();

    if (checkError || !existing) {
      console.error('Artwork not found for deletion:', checkError);
      return {
        success: false,
        message: 'Project not found. It may have already been deleted.',
      };
    }

    // Delete image files from storage
    if (images.length > 0) {
      // Extract just the filenames from full URLs
      const imageFilenames = images.map((img) => {
        const parts = img.split('/');
        return parts[parts.length - 1];
      });

      const imagePaths = imageFilenames.map((filename) => `${folderPath}/${filename}`);

      const { error: storageError } = await supabase.storage
        .from('sculpture-images')
        .remove(imagePaths);

      if (storageError) {
        console.warn('Warning: Failed to delete some images from storage:', storageError);
        // Continue with database deletion even if storage deletion fails
        // The images will be orphaned but the project can still be deleted
      }
    }

    // Delete artwork record from database
    const { error: dbError } = await supabase.from('artworks').delete().eq('id', id);

    if (dbError) {
      console.error('Error deleting artwork from database:', dbError);

      if (dbError.code === '42501') {
        return { success: false, message: 'You do not have permission to delete this project. Please contact an administrator.' };
      }
      if (dbError.code === '23503') {
        return { success: false, message: 'Cannot delete: This project has related data that must be removed first.' };
      }

      return { success: false, message: `Failed to delete project: ${dbError.message}` };
    }

    // Invalidate artwork and image caches
    revalidateTag('artworks', 'max');
    revalidateTag('images', 'max');
    revalidatePath('/admin');

    return { success: true, message: `"${existing.title}" has been deleted successfully.` };
  } catch (err: any) {
    console.error('Unexpected error deleting artwork:', err);

    if (err.message?.includes('network')) {
      return { success: false, message: 'Network error. Please check your internet connection and try again.' };
    }

    return { success: false, message: 'An unexpected error occurred while deleting. Please try again.' };
  }
}
