'use server';

import { createClient } from '@/utils/supabase/server';
import { revalidateTag } from 'next/cache';

type UpdateResult = {
  success: boolean;
  message: string;
};

export async function updateContactInfo(formData: FormData): Promise<UpdateResult> {
  const heading = formData.get('heading') as string;
  const tagline = formData.get('tagline') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const address = formData.get('address') as string;

  try {
    const supabase = await createClient();

    const content = {
      heading,
      tagline,
      email,
      phone,
      address,
    };

    // Try to update existing record, or insert if it doesn't exist
    const { data: existing } = await supabase
      .from('site_content')
      .select('id')
      .eq('type', 'contact')
      .single();

    let error;
    if (existing) {
      const result = await supabase
        .from('site_content')
        .update({ content, updated_at: new Date().toISOString() })
        .eq('type', 'contact');
      error = result.error;
    } else {
      const result = await supabase
        .from('site_content')
        .insert({ type: 'contact', content, updated_at: new Date().toISOString() });
      error = result.error;
    }

    if (error) {
      console.error('Error updating contact info:', error);
      return { success: false, message: error.message };
    }

    revalidateTag('site-content', 'max');
    return { success: true, message: 'Contact info updated successfully!' };
  } catch (err: any) {
    console.error('Unexpected error:', err);
    return { success: false, message: err.message || 'Unexpected error occurred.' };
  }
}
