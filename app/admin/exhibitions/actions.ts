'use server';
import { createClient } from '@/utils/supabase/server';
import { revalidateTag } from 'next/cache';
import { Exhibition } from '@/types/exhibitions';

type ActionResult = {
  success: boolean;
  message?: string;
  id?: number;
};

export async function createExhibition(data: {
  title: string;
  location: string;
  date: string;
}): Promise<ActionResult> {
  try {
    const supabase = await createClient();

    const { data: newExhibition, error } = await supabase
      .from('exhibitions')
      .insert({
        title: data.title,
        location: data.location,
        date: data.date,
      })
      .select()
      .single();

    if (error) return { success: false, message: error.message };

    revalidateTag('exhibitions', 'max');
    return { success: true, id: newExhibition.id };
  } catch (err: any) {
    return { success: false, message: err.message || 'Unexpected error' };
  }
}

export async function updateExhibition(exhibition: Exhibition): Promise<ActionResult> {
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

    revalidateTag('exhibitions', 'max');
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message || 'Unexpected error' };
  }
}

export async function deleteExhibition(id: number): Promise<ActionResult> {
  try {
    const supabase = await createClient();

    const { error } = await supabase.from('exhibitions').delete().eq('id', id);

    if (error) return { success: false, message: error.message };

    revalidateTag('exhibitions', 'max');
    return { success: true };
  } catch (err: any) {
    return { success: false, message: err.message || 'Unexpected error' };
  }
}
