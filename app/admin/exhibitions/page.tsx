// app/admin/exhibitions/page.server.tsx
import { createClient } from '@/utils/supabase/server';
import AdminExhibitionsPage from './EditExhibitions';

export default async function AdminExhibitionsPageWrapper() {
  const supabase = await createClient();
  const { data } = await supabase.from('exhibitions').select().order('id', { ascending: true });
  const exhibitions = data || [];

  return <AdminExhibitionsPage exhibitions={exhibitions} />;
}
