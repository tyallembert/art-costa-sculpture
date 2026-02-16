import { createClient } from '@/utils/supabase/server';
import HomeForm from './HomeForm';
import { HomeContent } from '@/types/site-content';

// Default content if database is empty
const defaultContent: HomeContent = {
  id: 1,
  intro_headline: 'Transforming Cardboard into Art',
  intro_description:
    'From his studio in Putney, Vermont, Art Costa creates striking sculptures entirely from recycled cardboard. Each piece celebrates the hidden beauty in everyday materials, proving that art can be both sustainable and extraordinary.',
  updated_at: new Date().toISOString(),
};

export default async function AdminHomePage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_content')
    .select()
    .eq('type', 'home')
    .single();

  const content: HomeContent = data
    ? {
        id: data.id,
        intro_headline: data.content?.intro_headline || defaultContent.intro_headline,
        intro_description: data.content?.intro_description || defaultContent.intro_description,
        updated_at: data.updated_at,
      }
    : defaultContent;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b border-foreground/10 pb-4">
        <div>
          <h1 className="text-3xl font-semibold text-primary mb-1">Edit Home Page</h1>
          <p className="text-muted-foreground text-sm">
            Update the intro content displayed on the landing page.
          </p>
        </div>
      </div>

      <HomeForm content={content} />
    </div>
  );
}
