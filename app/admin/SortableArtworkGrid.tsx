'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GripVertical } from 'lucide-react';
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { toast } from 'sonner';
import { reorderArtworks } from './actions';

type Artwork = {
  id: string | number;
  title: string;
  folder_path: string;
  images?: string[];
};

function SortableCard({ artwork }: { artwork: Artwork }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: artwork.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 'auto',
  } as React.CSSProperties;

  const firstImage = artwork.images?.[0];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="relative rounded-xl overflow-hidden border border-foreground/10 hover:shadow-md transition-shadow bg-card"
    >
      <button
        type="button"
        aria-label="Drag to reorder"
        className="absolute top-2 left-2 z-10 p-1.5 rounded-md bg-background/80 backdrop-blur-sm border border-foreground/10 text-foreground/70 hover:text-foreground cursor-grab active:cursor-grabbing touch-none"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-4 h-4" />
      </button>

      {firstImage ? (
        <Image
          src={firstImage}
          alt={artwork.title}
          width={800}
          height={600}
          className="w-full h-auto object-cover rounded-t-xl opacity-95"
        />
      ) : (
        <div className="w-full h-48 bg-secondary/20 animate-pulse rounded-t-xl" />
      )}
      <div className="p-3 flex justify-between items-center">
        <h3 className="font-medium text-lg">{artwork.title}</h3>
        <Link
          href={`/admin/edit/${artwork.folder_path}`}
          className="px-3 py-1.5 bg-primary text-background text-sm rounded-md hover:bg-primary/80 active:bg-primary/70 transition-all shadow-sm hover:shadow-md"
        >
          Edit
        </Link>
      </div>
    </div>
  );
}

export default function SortableArtworkGrid({
  artworks: initialArtworks,
}: {
  artworks: Artwork[];
}) {
  const [artworks, setArtworks] = useState(initialArtworks);
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = artworks.findIndex((a) => a.id === active.id);
    const newIndex = artworks.findIndex((a) => a.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const next = arrayMove(artworks, oldIndex, newIndex);
    const previous = artworks;
    setArtworks(next);
    setStatus('saving');
    setErrorMessage(null);
    const toastId = toast.loading('Saving order…');

    startTransition(async () => {
      const result = await reorderArtworks(next.map((a) => a.id));
      if (result.success) {
        setStatus('saved');
        setTimeout(() => setStatus('idle'), 1500);
        toast.success('Order saved', { id: toastId });
      } else {
        setArtworks(previous);
        setStatus('error');
        const message = result.message ?? 'Failed to save order.';
        setErrorMessage(message);
        toast.error('Failed to save order', { id: toastId, description: message });
      }
    });
  }

  return (
    <>
      <div className="mb-4 h-5 text-sm">
        {status === 'saving' && (
          <span className="text-muted-foreground">Saving order…</span>
        )}
        {status === 'saved' && <span className="text-green-600">Order saved</span>}
        {status === 'error' && (
          <span className="text-red-500">{errorMessage}</span>
        )}
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={artworks.map((a) => a.id)}
          strategy={rectSortingStrategy}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {artworks.map((artwork) => (
              <SortableCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </>
  );
}
