import { createClient } from '@/utils/supabase/server';
import AboutForm from './AboutForm';
import { AboutContent } from '@/types/site-content';

// Default content if database is empty
const defaultContent: AboutContent = {
  id: 1,
  title: 'Art Costa',
  bio_paragraphs: [
    "My sculptures are the results of a lifelong passion for the re-purposing of found objects and materials. Having grown up on a California dairy farm, nothing was ever wasted. Making my own toys with whatever was available graduated to the construction of art from whatever was free, or at least cheap at yard sales, influenced heavily by the California Funk art movement in the 1970's and '80's.",
    'My current focus is on sculptures inspired by my interest in life forms we are finding in the deepest parts of the ocean. They are made of cardboard, scavenged from the back of appliance stores, in combination with natural materials and paper mache.',
  ],
  hero_image_url: '/storage/v1/object/public/other-images/art_sitting.jpeg',
  secondary_image_url: '/storage/v1/object/public/other-images/art_sign.jpg',
  updated_at: new Date().toISOString(),
};

export default async function AdminAboutPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_content')
    .select()
    .eq('type', 'about')
    .single();

  // Handle both old format and new format
  let bio_paragraphs: string[] = [];
  if (data) {
    if (Array.isArray(data.content?.bio_paragraphs)) {
      bio_paragraphs = data.content.bio_paragraphs;
    } else if (data.content?.bio_paragraph_1 || data.content?.bio_paragraph_2) {
      if (data.content?.bio_paragraph_1) bio_paragraphs.push(data.content.bio_paragraph_1);
      if (data.content?.bio_paragraph_2) bio_paragraphs.push(data.content.bio_paragraph_2);
    } else {
      bio_paragraphs = defaultContent.bio_paragraphs;
    }
  }

  const content: AboutContent = data
    ? {
        id: data.id,
        title: data.content?.title || defaultContent.title,
        bio_paragraphs,
        hero_image_url: data.content?.hero_image_url || defaultContent.hero_image_url,
        secondary_image_url: data.content?.secondary_image_url || defaultContent.secondary_image_url,
        updated_at: data.updated_at,
      }
    : defaultContent;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b border-foreground/10 pb-4">
        <div>
          <h1 className="text-3xl font-semibold text-primary mb-1">Edit About Page</h1>
          <p className="text-muted-foreground text-sm">
            Update the content displayed on the public About page.
          </p>
        </div>
      </div>

      <AboutForm content={content} />
    </div>
  );
}
