'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidateTag } from 'next/cache';

type UpdateResult = {
  success: boolean;
  message: string;
};

export async function updateHomeContent(formData: FormData): Promise<UpdateResult> {
  const intro_headline = formData.get('intro_headline') as string;
  const intro_description = formData.get('intro_description') as string;

  if (!intro_headline?.trim()) {
    return { success: false, message: 'Headline is required' };
  }

  if (!intro_description?.trim()) {
    return { success: false, message: 'Description is required' };
  }

  try {
    const supabase = await createClient();

    const content = {
      intro_headline: intro_headline.trim(),
      intro_description: intro_description.trim(),
    };

    // Try to update existing record, or insert if it doesn't exist
    const { data: existing } = await supabase
      .from('site_content')
      .select('id')
      .eq('type', 'home')
      .single();

    let error;
    if (existing) {
      const result = await supabase
        .from('site_content')
        .update({ content, updated_at: new Date().toISOString() })
        .eq('type', 'home');
      error = result.error;
    } else {
      const result = await supabase
        .from('site_content')
        .insert({ type: 'home', content, updated_at: new Date().toISOString() });
      error = result.error;
    }

    if (error) {
      console.error('Error updating home content:', error);
      return { success: false, message: error.message };
    }

    revalidateTag('site-content', 'max');
    return { success: true, message: 'Home page updated successfully!' };
  } catch (err: any) {
    console.error('Unexpected error:', err);
    return { success: false, message: err.message || 'Unexpected error occurred.' };
  }
}
