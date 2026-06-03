'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { updateHomeContent } from './actions';
import { HomeContent } from '@/types/site-content';

type Props = {
  content: HomeContent;
};

export default function HomeForm({ content }: Props) {
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    setStatus({ type: null, message: '' });

    const toastId = toast.loading('Saving home page…');

    startTransition(async () => {
      const result = await updateHomeContent(formData);
      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        toast.success('Home page saved', { id: toastId });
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
      <div>
        <label htmlFor="intro_headline" className="block text-sm font-medium text-muted-foreground mb-1">
          Intro Headline
        </label>
        <input
          id="intro_headline"
          name="intro_headline"
          defaultValue={content.intro_headline}
          className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
          placeholder="Transforming Cardboard into Art"
        />
        <p className="text-xs text-muted-foreground mt-1">
          The main heading shown in the intro section below the hero video
        </p>
      </div>

      <div>
        <label htmlFor="intro_description" className="block text-sm font-medium text-muted-foreground mb-1">
          Intro Description
        </label>
        <textarea
          id="intro_description"
          name="intro_description"
          defaultValue={content.intro_description}
          rows={5}
          className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none"
          placeholder="From his studio in Putney, Vermont..."
        />
        <p className="text-xs text-muted-foreground mt-1">
          A brief description about the artist and their work (2-3 sentences recommended)
        </p>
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
