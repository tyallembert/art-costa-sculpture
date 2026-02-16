'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidateTag } from 'next/cache';

type UpdateResult = {
  success: boolean;
  message: string;
};

export async function updateAboutContent(formData: FormData): Promise<UpdateResult> {
  const title = formData.get('title') as string;
  const bio_paragraphs_json = formData.get('bio_paragraphs') as string;
  const hero_image_url = formData.get('hero_image_url') as string;
  const secondary_image_url = formData.get('secondary_image_url') as string;

  // Parse the paragraphs array
  let bio_paragraphs: string[] = [];
  try {
    bio_paragraphs = JSON.parse(bio_paragraphs_json);
  } catch {
    return { success: false, message: 'Invalid paragraphs data' };
  }

  // Validate max paragraphs
  if (bio_paragraphs.length > 20) {
    return { success: false, message: 'Maximum 20 paragraphs allowed' };
  }

  try {
    const supabase = await createClient();

    const content = {
      title,
      bio_paragraphs,
      hero_image_url,
      secondary_image_url,
    };

    // Try to update existing record, or insert if it doesn't exist
    const { data: existing } = await supabase
      .from('site_content')
      .select('id')
      .eq('type', 'about')
      .single();

    let error;
    if (existing) {
      const result = await supabase
        .from('site_content')
        .update({ content, updated_at: new Date().toISOString() })
        .eq('type', 'about');
      error = result.error;
    } else {
      const result = await supabase
        .from('site_content')
        .insert({ type: 'about', content, updated_at: new Date().toISOString() });
      error = result.error;
    }

    if (error) {
      console.error('Error updating about content:', error);
      return { success: false, message: error.message };
    }

    revalidateTag('site-content', 'max');
    return { success: true, message: 'About page updated successfully!' };
  } catch (err: any) {
    console.error('Unexpected error:', err);
    return { success: false, message: err.message || 'Unexpected error occurred.' };
  }
}
