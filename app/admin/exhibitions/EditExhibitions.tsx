'use client';
import React, { useState } from 'react';
import { Exhibition } from '@/types/exhibitions';
import { updateExhibition } from './actions';

type ExhibitionWithEditing = Exhibition & { isSaving?: boolean; error?: string; success?: boolean };

export default function AdminExhibitionsPage({ exhibitions }: { exhibitions: Exhibition[] }) {
  const [exhibitionList, setExhibitionList] = useState<ExhibitionWithEditing[]>(exhibitions);

  const handleChange = (id: number | string, field: keyof Exhibition, value: string) => {
    setExhibitionList((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, [field]: value } : ex))
    );
  };

  const handleSave = async (id: number | string) => {
    setExhibitionList((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, isSaving: true, success: false, error: undefined } : ex))
    );

    const exhibition = exhibitionList.find((ex) => ex.id === id);
    if (!exhibition) return;

    const result = await updateExhibition(exhibition);

    setExhibitionList((prev) =>
      prev.map((ex) =>
        ex.id === id
          ? {
              ...ex,
              isSaving: false,
              success: result.success,
              error: result.success ? undefined : result.message,
            }
          : ex
      )
    );
  };

  return (
    <div className="w-[90%] m-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Admin: Exhibitions</h1>
      <div className="grid gap-4">
        {exhibitionList.map((ex) => (
          <div
            key={ex.id}
            className="p-4 border border-border rounded-md hover:shadow-md transition flex flex-col gap-2"
          >
            <label className="text-sm text-muted-foreground">Title</label>
            <input
              className="p-2 border border-input rounded bg-card text-card-foreground"
              value={ex.title}
              onChange={(e) => handleChange(ex.id, 'title', e.target.value)}
            />
            <label className="text-sm text-muted-foreground">Location</label>
            <input
              className="p-2 border border-input rounded bg-card text-card-foreground"
              value={ex.location}
              onChange={(e) => handleChange(ex.id, 'location', e.target.value)}
            />
            <label className="text-sm text-muted-foreground">Date</label>
            <input
              className="p-2 border border-input rounded bg-card text-card-foreground"
              value={ex.date}
              onChange={(e) => handleChange(ex.id, 'date', e.target.value)}
            />
            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => handleSave(ex.id)}
                disabled={ex.isSaving}
                className="px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition"
              >
                {ex.isSaving ? 'Saving...' : 'Save'}
              </button>
              {ex.success && <span className="text-green-500">Saved!</span>}
              {ex.error && <span className="text-red-500">{ex.error}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
