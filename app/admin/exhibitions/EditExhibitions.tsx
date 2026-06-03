'use client';
import React, { useState } from 'react';
import { toast } from 'sonner';
import { Exhibition } from '@/types/exhibitions';
import { createExhibition, updateExhibition, deleteExhibition } from './actions';
import { Plus, Trash2, Save, ChevronDown, ChevronUp, MapPin, Calendar, X } from 'lucide-react';

type ExhibitionWithState = Exhibition & {
  isSaving?: boolean;
  isDeleting?: boolean;
  error?: string;
  success?: boolean;
};

type NewExhibition = {
  title: string;
  location: string;
  date: string;
};

export default function AdminExhibitionsPage({ exhibitions }: { exhibitions: Exhibition[] }) {
  const [exhibitionList, setExhibitionList] = useState<ExhibitionWithState[]>(exhibitions);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newExhibition, setNewExhibition] = useState<NewExhibition>({ title: '', location: '', date: '' });
  const [isAdding, setIsAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [vtExpanded, setVtExpanded] = useState(true);
  const [otherExpanded, setOtherExpanded] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter and group exhibitions
  const filteredExhibitions = exhibitionList.filter(
    (ex) =>
      ex.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ex.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const vtExhibitions = filteredExhibitions
    .filter((ex) => ex.location.includes('VT'))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const otherExhibitions = filteredExhibitions
    .filter((ex) => !ex.location.includes('VT'))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleChange = (id: number, field: keyof Exhibition, value: string) => {
    setExhibitionList((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, [field]: value, success: false } : ex))
    );
  };

  const handleSave = async (id: number) => {
    setExhibitionList((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, isSaving: true, success: false, error: undefined } : ex))
    );

    const exhibition = exhibitionList.find((ex) => ex.id === id);
    if (!exhibition) return;

    const toastId = toast.loading('Saving exhibition…');
    const result = await updateExhibition(exhibition);

    setExhibitionList((prev) =>
      prev.map((ex) =>
        ex.id === id
          ? { ...ex, isSaving: false, success: result.success, error: result.success ? undefined : result.message }
          : ex
      )
    );

    if (result.success) {
      toast.success('Exhibition saved', { id: toastId });
    } else {
      toast.error('Save failed', { id: toastId, description: result.message });
    }
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm('Are you sure you want to delete this exhibition?');
    if (!confirmed) return;

    setExhibitionList((prev) => prev.map((ex) => (ex.id === id ? { ...ex, isDeleting: true } : ex)));

    const toastId = toast.loading('Deleting exhibition…');
    const result = await deleteExhibition(id);

    if (result.success) {
      setExhibitionList((prev) => prev.filter((ex) => ex.id !== id));
      toast.success('Exhibition deleted', { id: toastId });
    } else {
      setExhibitionList((prev) =>
        prev.map((ex) => (ex.id === id ? { ...ex, isDeleting: false, error: result.message } : ex))
      );
      toast.error('Delete failed', { id: toastId, description: result.message });
    }
  };

  const handleAdd = async () => {
    if (!newExhibition.title || !newExhibition.location || !newExhibition.date) {
      setAddError('Please fill in all fields');
      toast.error('Please fill in all fields');
      return;
    }

    setIsAdding(true);
    setAddError(null);
    const toastId = toast.loading('Adding exhibition…');

    const result = await createExhibition(newExhibition);

    if (result.success && result.id) {
      const newId = result.id;
      setExhibitionList((prev) => [
        ...prev,
        {
          id: newId,
          title: newExhibition.title,
          location: newExhibition.location,
          date: newExhibition.date,
          created_at: new Date().toISOString(),
        },
      ]);
      setNewExhibition({ title: '', location: '', date: '' });
      setShowAddForm(false);
      toast.success('Exhibition added', { id: toastId });
    } else {
      const message = result.message || 'Failed to add exhibition';
      setAddError(message);
      toast.error('Could not add exhibition', { id: toastId, description: message });
    }

    setIsAdding(false);
  };

  const ExhibitionCard = ({ ex }: { ex: ExhibitionWithState }) => (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="grid md:grid-cols-[1fr_1fr_150px_auto] gap-4 items-start">
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-wide">Title</label>
          <input
            className="w-full mt-1 p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={ex.title}
            onChange={(e) => handleChange(ex.id, 'title', e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-wide">Location</label>
          <input
            className="w-full mt-1 p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={ex.location}
            onChange={(e) => handleChange(ex.id, 'location', e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground uppercase tracking-wide">Date</label>
          <input
            type="date"
            className="w-full mt-1 p-2 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={ex.date}
            onChange={(e) => handleChange(ex.id, 'date', e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 mt-6">
          <button
            onClick={() => handleSave(ex.id)}
            disabled={ex.isSaving}
            className="p-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition disabled:opacity-50"
            title="Save"
          >
            {ex.isSaving ? (
              <span className="w-5 h-5 block border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
          </button>
          <button
            onClick={() => handleDelete(ex.id)}
            disabled={ex.isDeleting}
            className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-md transition disabled:opacity-50"
            title="Delete"
          >
            {ex.isDeleting ? (
              <span className="w-5 h-5 block border-2 border-red-300 border-t-red-500 rounded-full animate-spin" />
            ) : (
              <Trash2 className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
      {(ex.success || ex.error) && (
        <div className={`mt-2 text-sm ${ex.success ? 'text-green-500' : 'text-red-500'}`}>
          {ex.success ? 'Saved!' : ex.error}
        </div>
      )}
    </div>
  );

  const SectionHeader = ({
    title,
    count,
    expanded,
    onToggle,
  }: {
    title: string;
    count: number;
    expanded: boolean;
    onToggle: () => void;
  }) => (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition mb-4"
    >
      <div className="flex items-center gap-3">
        <MapPin className="w-5 h-5 text-muted-foreground" />
        <span className="text-xl font-semibold">{title}</span>
        <span className="text-sm text-muted-foreground">({count} exhibitions)</span>
      </div>
      {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
    </button>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
        <div>
          <h1 className="text-3xl font-bold">Exhibitions</h1>
          <p className="text-muted-foreground">Manage exhibition history</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition"
        >
          <Plus className="w-5 h-5" />
          Add Exhibition
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search exhibitions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-80 p-3 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
        />
      </div>

      {/* Add Exhibition Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl p-6 w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Add New Exhibition</h2>
              <button
                onClick={() => setShowAddForm(false)}
                className="p-1 text-muted-foreground hover:text-foreground transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Title</label>
                <input
                  className="w-full p-3 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                  placeholder="Exhibition title"
                  value={newExhibition.title}
                  onChange={(e) => setNewExhibition({ ...newExhibition, title: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Location</label>
                <input
                  className="w-full p-3 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                  placeholder="City, State (e.g., Burlington, VT)"
                  value={newExhibition.location}
                  onChange={(e) => setNewExhibition({ ...newExhibition, location: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Date</label>
                <input
                  type="date"
                  className="w-full p-3 border border-input rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary outline-none"
                  value={newExhibition.date}
                  onChange={(e) => setNewExhibition({ ...newExhibition, date: e.target.value })}
                />
              </div>

              {addError && <p className="text-red-500 text-sm">{addError}</p>}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleAdd}
                  disabled={isAdding}
                  className="flex-1 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition disabled:opacity-50 font-medium"
                >
                  {isAdding ? 'Adding...' : 'Add Exhibition'}
                </button>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 border border-border rounded-md hover:bg-muted transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Vermont Exhibitions */}
      <section className="mb-8">
        <SectionHeader
          title="Vermont"
          count={vtExhibitions.length}
          expanded={vtExpanded}
          onToggle={() => setVtExpanded(!vtExpanded)}
        />
        {vtExpanded && (
          <div className="space-y-3">
            {vtExhibitions.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No Vermont exhibitions found</p>
            ) : (
              vtExhibitions.map((ex) => <ExhibitionCard key={ex.id} ex={ex} />)
            )}
          </div>
        )}
      </section>

      {/* Other Exhibitions */}
      <section>
        <SectionHeader
          title="California & Other"
          count={otherExhibitions.length}
          expanded={otherExpanded}
          onToggle={() => setOtherExpanded(!otherExpanded)}
        />
        {otherExpanded && (
          <div className="space-y-3">
            {otherExhibitions.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No other exhibitions found</p>
            ) : (
              otherExhibitions.map((ex) => <ExhibitionCard key={ex.id} ex={ex} />)
            )}
          </div>
        )}
      </section>
    </div>
  );
}
