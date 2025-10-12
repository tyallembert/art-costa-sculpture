// app/admin/page.tsx
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";

type SupabaseImage = { name: string };
type Artwork = { id: string | number; title: string; folder_path: string; images?: string[] };

export const metadata = {
  title: "Admin Dashboard | Art Costa Sculptures",
};

export default async function AdminGallery() {
  const supabase = await createClient();
  const { data: artworks, error } = await supabase.from("artworks").select();

  if (error) console.error("Error fetching artworks:", error);
  const safeArtworks: Artwork[] = Array.isArray(artworks) ? artworks : [];

  const artworksWithImages = await Promise.all(
    safeArtworks.map(async (artwork) => {
      const images = await getImages(artwork.folder_path);
      return { ...artwork, images };
    })
  );

  async function getImages(folderName: string): Promise<string[]> {
    const { data: images } = await supabase
      .storage
      .from("sculpture-images")
      .list(folderName, { sortBy: { column: "name", order: "asc" } });

    return (
      images?.map((img) => {
        const { data } = supabase.storage
          .from("sculpture-images")
          .getPublicUrl(`${folderName}/${img.name}`);
        return data.publicUrl;
      }) || []
    );
  }

  return (
    <section className="px-8 py-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-primary">Manage Projects</h1>
        <Link
          href="/admin/add"
          className="px-4 py-2 bg-primary text-background rounded-md hover:bg-primary/80 active:bg-primary/70 transition-all shadow-sm hover:shadow-md"
        >
          + Add Project
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {artworksWithImages.map((artwork) => {
          const firstImage = artwork.images?.[0];
          return (
            <div
              key={artwork.id}
              className="relative rounded-xl overflow-hidden border border-foreground/10 hover:shadow-md transition-all bg-card"
            >
              {firstImage ? (
                <Image
                  src={firstImage}
                  alt={artwork.title}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover rounded-t-xl opacity-95 transition-opacity"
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
        })}
      </div>
    </section>
  );
}
