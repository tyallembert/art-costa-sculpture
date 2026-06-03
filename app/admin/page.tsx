// app/admin/page.tsx
import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
import SortableArtworkGrid from "./SortableArtworkGrid";

type Artwork = {
  id: string | number;
  title: string;
  folder_path: string;
  images?: string[];
  display_order?: number | null;
};

export const metadata = {
  title: "Admin Dashboard | Art Costa Sculptures",
};

export default async function AdminGallery() {
  const supabase = await createClient();
  const { data: artworks, error } = await supabase
    .from("artworks")
    .select()
    .order("display_order", { ascending: true, nullsFirst: false })
    .order("id", { ascending: true });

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
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-2xl font-semibold text-primary">Manage Projects</h1>
        <Link
          href="/admin/add"
          className="px-4 py-2 bg-primary text-background rounded-md hover:bg-primary/80 active:bg-primary/70 transition-all shadow-sm hover:shadow-md"
        >
          + Add Project
        </Link>
      </div>
      <p className="text-sm text-muted-foreground mb-6">
        Drag the handle on a card to reorder. Changes save automatically.
      </p>

      <SortableArtworkGrid artworks={artworksWithImages} />
    </section>
  );
}
