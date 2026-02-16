'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidateTag } from 'next/cache';

export async function createArtwork(formData: FormData) {
  const title = formData.get('title') as string;
  const year = formData.get('year') as string;
  const description = formData.get('description') as string;
  const folder_path = formData.get('folder_path') as string;

  try {
      const supabase = await createClient();

      const { error } = await supabase.from('artworks').insert([
        {
          title,
          description,
          year,
          folder_path,
        },
      ]);

      if (error) {
        return { success: false, message: `Error creating project: ${error.message}` };
      }

      // Invalidate artwork cache so new artwork appears
      revalidateTag('artworks');

      return { success: true, message: 'New project created successfully!' };

    } catch (err) {
      console.error('Unexpected error:', err);
      return { success: false, message: 'Unexpected error occurred.' };
    }
}
