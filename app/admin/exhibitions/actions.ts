'use server';
import { createClient } from '@/utils/supabase/server';
import { Exhibition } from '@/types/exhibitions';

type UpdateResult = {
  success: boolean;
  message?: string;
};

export async function updateExhibition(exhibition: Exhibition): Promise<UpdateResult> {
  try {
    const supabase = await createClient();

    const { error } = await supabase
      .from('exhibitions')
      .update({
        title: exhibition.title,
        location: exhibition.location,
        date: exhibition.date,
      })
      .eq('id', exhibition.id);

    if (error) return { success: false, message: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message || 'Unexpected error' };
  }
}
