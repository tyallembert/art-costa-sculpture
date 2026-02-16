import { createClient } from '@/utils/supabase/server';
import ContactInfoForm from './ContactForm';
import { ContactInfo } from '@/types/site-content';

// Default content if database is empty
const defaultContent: ContactInfo = {
  id: 1,
  heading: 'Reach Out Now!',
  tagline: "Every fold begins a story — let's create yours together.",
  email: '',
  phone: '',
  address: '',
  updated_at: new Date().toISOString(),
};

export default async function AdminContactPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_content')
    .select()
    .eq('type', 'contact')
    .single();

  const content: ContactInfo = data
    ? {
        id: data.id,
        heading: data.content?.heading || defaultContent.heading,
        tagline: data.content?.tagline || defaultContent.tagline,
        email: data.content?.email || defaultContent.email,
        phone: data.content?.phone || defaultContent.phone,
        address: data.content?.address || defaultContent.address,
        updated_at: data.updated_at,
      }
    : defaultContent;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b border-foreground/10 pb-4">
        <div>
          <h1 className="text-3xl font-semibold text-primary mb-1">Edit Contact Info</h1>
          <p className="text-muted-foreground text-sm">
            Update the contact page content and contact details.
          </p>
        </div>
      </div>

      <ContactInfoForm content={content} />
    </div>
  );
}
