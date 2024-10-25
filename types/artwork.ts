
type Artwork = {
    id: number,
    created_at: string,
    title: string,
    description: string,
    folder_path: string,
    images: string[]
}
type SupabaseImage = {
    name: string;
    id: string;
    updated_at: string;
    created_at: string;
    metadata: Record<string, any> | null;
  };