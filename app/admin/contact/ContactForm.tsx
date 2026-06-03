'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { updateContactInfo } from './actions';
import { ContactInfo } from '@/types/site-content';

type Props = {
  content: ContactInfo;
};

export default function ContactInfoForm({ content }: Props) {
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    setStatus({ type: null, message: '' });

    const toastId = toast.loading('Saving contact info…');

    startTransition(async () => {
      const result = await updateContactInfo(formData);
      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        toast.success('Contact info saved', { id: toastId });
      } else {
        setStatus({ type: 'error', message: result.message });
        toast.error('Save failed', { id: toastId, description: result.message });
      }
    });
  }

  return (
    <form
      action={handleSubmit}
      className="max-w-4xl mx-auto bg-card border border-border rounded-xl p-6 shadow-sm space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="heading" className="block text-sm font-medium text-muted-foreground mb-1">
            Page Heading
          </label>
          <input
            id="heading"
            name="heading"
            defaultValue={content.heading}
            className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        <div>
          <label htmlFor="tagline" className="block text-sm font-medium text-muted-foreground mb-1">
            Tagline / Quote
          </label>
          <input
            id="tagline"
            name="tagline"
            defaultValue={content.tagline}
            className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
          />
        </div>
      </div>

      <hr className="border-border" />

      <div>
        <h3 className="text-lg font-medium mb-4">Contact Details</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-1">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              defaultValue={content.email}
              placeholder="art@example.com"
              className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-muted-foreground mb-1">
              Phone Number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={content.phone}
              placeholder="(555) 123-4567"
              className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="address" className="block text-sm font-medium text-muted-foreground mb-1">
            Address / Location
          </label>
          <textarea
            id="address"
            name="address"
            defaultValue={content.address}
            rows={2}
            placeholder="123 Art Street, Burlington, VT 05401"
            className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-border">
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all disabled:opacity-70 font-medium"
        >
          {isPending ? 'Saving...' : 'Save Changes'}
        </button>

        {status.type && (
          <p
            className={`text-sm ${
              status.type === 'success' ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
