'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidateTag } from 'next/cache';

type ActionResult = {
  success: boolean;
  message: string;
};

export async function createArtwork(formData: FormData): Promise<ActionResult> {
  const title = formData.get('title') as string;
  const year = formData.get('year') as string;
  const description = formData.get('description') as string;
  const folder_path = formData.get('folder_path') as string;

  // Validation
  if (!title || title.trim().length === 0) {
    return { success: false, message: 'Title is required. Please enter a project title.' };
  }

  if (title.length > 200) {
    return { success: false, message: 'Title is too long. Maximum 200 characters allowed.' };
  }

  if (!folder_path || folder_path.trim().length === 0) {
    return { success: false, message: 'Folder path could not be generated. Please enter a valid title.' };
  }

  if (folder_path.length > 100) {
    return { success: false, message: 'Folder path is too long. Please use a shorter title.' };
  }

  if (description && description.length > 5000) {
    return { success: false, message: 'Description is too long. Maximum 5000 characters allowed.' };
  }

  try {
    const supabase = await createClient();

    // Check if folder_path already exists
    const { data: existing, error: checkError } = await supabase
      .from('artworks')
      .select('id')
      .eq('folder_path', folder_path)
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 = no rows returned, which is what we want
      console.error('Error checking existing artwork:', checkError);
      return { success: false, message: 'Unable to verify if project name is unique. Please try again.' };
    }

    if (existing) {
      return {
        success: false,
        message: `A project with a similar title already exists. The folder path "${folder_path}" is already in use. Please choose a different title.`,
      };
    }

    // Insert the artwork
    const { error: insertError } = await supabase.from('artworks').insert([
      {
        title: title.trim(),
        description: description?.trim() || null,
        year: year || null,
        folder_path,
      },
    ]);

    if (insertError) {
      console.error('Error creating artwork:', insertError);

      // Handle specific database errors
      if (insertError.code === '23505') {
        return { success: false, message: 'A project with this title or folder path already exists.' };
      }
      if (insertError.code === '23502') {
        return { success: false, message: 'Missing required fields. Please fill in all required information.' };
      }
      if (insertError.code === '42501') {
        return { success: false, message: 'You do not have permission to create projects. Please contact an administrator.' };
      }

      return { success: false, message: `Failed to create project: ${insertError.message}` };
    }

    // Invalidate artwork cache so new artwork appears
    revalidateTag('artworks', 'max');

    return { success: true, message: 'Project created successfully! Redirecting to edit page...' };
  } catch (err: any) {
    console.error('Unexpected error creating artwork:', err);

    if (err.message?.includes('network')) {
      return { success: false, message: 'Network error. Please check your internet connection and try again.' };
    }

    return { success: false, message: 'An unexpected error occurred. Please try again or contact support.' };
  }
}
