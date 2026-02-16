"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function markAsRead(id: number) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("contact_submissions")
    .update({ read: true })
    .eq("id", id);

  if (error) {
    console.error("Error marking submission as read:", error);
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/submissions");
  return { success: true };
}
