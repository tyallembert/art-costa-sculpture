import Link from 'next/link';
import AddForm from './AddForm';
import { ArrowLeft } from 'lucide-react';

export default async function AddProjectPage() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
        <div>
          <h1 className="text-3xl font-bold">Add New Project</h1>
          <p className="text-muted-foreground mt-1">
            Create a new project and upload images
          </p>
        </div>

        <Link
          href="/admin"
          className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-md hover:bg-muted transition"
        >
          <ArrowLeft className="w-4 h-4" />
          All Projects
        </Link>
      </div>

      <AddForm />
    </div>
  );
}
