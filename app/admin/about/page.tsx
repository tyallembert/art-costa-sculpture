'use server';

export default async function AdminAboutPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b border-foreground/10 pb-4">
        <div>
          <h1 className="text-3xl font-semibold text-primary mb-1">Edit About Page</h1>
          <p className="text-muted-foreground text-sm">
            Create a new project entry and upload details for it.
          </p>
        </div>
      </div>
    </div>
  );
}
