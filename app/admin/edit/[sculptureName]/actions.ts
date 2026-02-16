'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidatePath, revalidateTag } from 'next/cache';

export async function updateArtwork(formData: FormData) {
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;

  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from('artworks')
      .update({ title, description })
      .eq('id', id);

    if (error) {
      console.error('Error updating artwork:', error);
      return { success: false, message: 'Failed to update artwork.' };
    }

    // Invalidate artwork cache so changes appear on public pages
    revalidateTag('artworks');
    revalidatePath('/admin');
    return { success: true, message: 'Artwork updated successfully.' };
  } catch (err) {
    console.error('Unexpected error:', err);
    return { success: false, message: 'Unexpected error occurred.' };
  }
}

export async function deleteArtwork(id: string, folderPath: string, images: string[]) {
  try {
    const supabase = await createClient();

    // Delete image files from storage
    if (images.length > 0) {
      const imagePaths = images.map((img) => `${folderPath}/${img}`);
      const { error: storageError } = await supabase.storage.from('artwork').remove(imagePaths);
      if (storageError) {
        console.warn('Failed to delete some images:', storageError);
      }
    }

    // Delete artwork record
    const { error: dbError } = await supabase.from('artworks').delete().eq('id', id);
    if (dbError) {
      console.error('Error deleting artwork:', dbError);
      return { success: false, message: 'Failed to delete artwork.' };
    }

    // Invalidate artwork and image caches
    revalidateTag('artworks');
    revalidateTag('images');
    revalidatePath('/admin');
    return { success: true, message: 'Artwork deleted successfully.' };
  } catch (err) {
    console.error('Unexpected error deleting artwork:', err);
    return { success: false, message: 'Unexpected error occurred.' };
  }
}
