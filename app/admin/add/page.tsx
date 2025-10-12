'use server';

import Link from 'next/link';
import AddForm from './AddForm';

export default async function AddProjectPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b border-foreground/10 pb-4">
        <div>
          <h1 className="text-3xl font-semibold text-primary mb-1">Add New Project</h1>
          <p className="text-muted-foreground text-sm">
            Create a new project entry and upload details for it.
          </p>
        </div>

        <Link
          href="/admin"
          className="px-4 py-2 bg-primary text-background rounded-md hover:bg-primary/80 active:bg-primary/70 transition-all shadow-sm hover:shadow-md"
        >
          ← All Projects
        </Link>
      </div>

      <AddForm />
    </div>
  );
}
