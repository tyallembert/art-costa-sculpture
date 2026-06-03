'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { updateAboutContent } from './actions';
import { AboutContent } from '@/types/site-content';
import { Plus, Trash2, GripVertical } from 'lucide-react';

type Props = {
  content: AboutContent;
};

const MAX_PARAGRAPHS = 20;

export default function AboutForm({ content }: Props) {
  const [paragraphs, setParagraphs] = useState<string[]>(content.bio_paragraphs);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const [isPending, startTransition] = useTransition();

  function addParagraph() {
    if (paragraphs.length < MAX_PARAGRAPHS) {
      setParagraphs([...paragraphs, '']);
    }
  }

  function removeParagraph(index: number) {
    if (paragraphs.length > 1) {
      setParagraphs(paragraphs.filter((_, i) => i !== index));
    }
  }

  function updateParagraph(index: number, value: string) {
    const updated = [...paragraphs];
    updated[index] = value;
    setParagraphs(updated);
  }

  function moveParagraph(index: number, direction: 'up' | 'down') {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === paragraphs.length - 1)
    ) {
      return;
    }

    const updated = [...paragraphs];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    setParagraphs(updated);
  }

  async function handleSubmit(formData: FormData) {
    setStatus({ type: null, message: '' });

    // Add paragraphs to form data
    formData.set('bio_paragraphs', JSON.stringify(paragraphs.filter((p) => p.trim())));

    const toastId = toast.loading('Saving about page…');

    startTransition(async () => {
      const result = await updateAboutContent(formData);
      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        toast.success('About page saved', { id: toastId });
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
        <label htmlFor="title" className="block text-sm font-medium text-muted-foreground mb-1">
          Title / Name
        </label>
        <input
          id="title"
          name="title"
          defaultValue={content.title}
          className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      {/* Dynamic paragraphs section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="block text-sm font-medium text-muted-foreground">
            Bio Paragraphs ({paragraphs.length}/{MAX_PARAGRAPHS})
          </label>
          <button
            type="button"
            onClick={addParagraph}
            disabled={paragraphs.length >= MAX_PARAGRAPHS}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            Add Paragraph
          </button>
        </div>

        <div className="space-y-4">
          {paragraphs.map((paragraph, index) => (
            <div key={index} className="relative group">
              <div className="flex gap-2">
                {/* Reorder buttons */}
                <div className="flex flex-col gap-1 pt-2">
                  <button
                    type="button"
                    onClick={() => moveParagraph(index, 'up')}
                    disabled={index === 0}
                    className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move up"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveParagraph(index, 'down')}
                    disabled={index === paragraphs.length - 1}
                    className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Move down"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                {/* Textarea */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-muted-foreground">Paragraph {index + 1}</span>
                  </div>
                  <textarea
                    value={paragraph}
                    onChange={(e) => updateParagraph(index, e.target.value)}
                    rows={4}
                    className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none resize-none"
                    placeholder="Enter paragraph text..."
                  />
                </div>

                {/* Delete button */}
                <button
                  type="button"
                  onClick={() => removeParagraph(index)}
                  disabled={paragraphs.length <= 1}
                  className="self-start mt-8 p-2 text-muted-foreground hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  title="Remove paragraph"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="hero_image_url" className="block text-sm font-medium text-muted-foreground mb-1">
            Hero Image URL
          </label>
          <input
            id="hero_image_url"
            name="hero_image_url"
            defaultValue={content.hero_image_url}
            placeholder="/storage/v1/object/public/other-images/..."
            className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none text-sm"
          />
          <p className="text-xs text-muted-foreground mt-1">Path after Supabase URL</p>
        </div>

        <div>
          <label htmlFor="secondary_image_url" className="block text-sm font-medium text-muted-foreground mb-1">
            Secondary Image URL
          </label>
          <input
            id="secondary_image_url"
            name="secondary_image_url"
            defaultValue={content.secondary_image_url}
            placeholder="/storage/v1/object/public/other-images/..."
            className="w-full p-3 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-primary outline-none text-sm"
          />
          <p className="text-xs text-muted-foreground mt-1">Path after Supabase URL</p>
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
