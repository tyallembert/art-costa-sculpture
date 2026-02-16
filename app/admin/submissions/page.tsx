import { createClient } from "@/utils/supabase/server";
import SubmissionsList from "./SubmissionsList";

export type ContactSubmission = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  subject: string;
  project_description: string;
  created_at: string;
  read: boolean;
};

export default async function AdminSubmissionsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("contact_submissions")
    .select()
    .order("created_at", { ascending: false });

  const submissions: ContactSubmission[] = data || [];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b border-foreground/10 pb-4">
        <div>
          <h1 className="text-3xl font-semibold text-primary mb-1">
            Contact Submissions
          </h1>
          <p className="text-muted-foreground text-sm">
            View and manage contact form submissions.
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          {submissions.filter((s) => !s.read).length} unread
        </div>
      </div>

      <SubmissionsList submissions={submissions} />
    </div>
  );
}
