"use server";

import { createClient } from "@/utils/supabase/server";

export type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  projectDescription: string;
};

export async function saveContactSubmission(formData: ContactFormData) {
  const supabase = await createClient();

  const { error } = await supabase.from("contact_submissions").insert({
    first_name: formData.firstName,
    last_name: formData.lastName,
    email: formData.email,
    phone: formData.phone,
    subject: formData.subject,
    project_description: formData.projectDescription,
  });

  if (error) {
    console.error("Error saving contact submission:", error);
    return { success: false, error: error.message };
  }

  return { success: true };
}
