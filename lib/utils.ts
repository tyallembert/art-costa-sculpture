import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Storage filename for a public image URL (the key used in artworks.image_captions)
export function imageFilename(url: string): string {
  return decodeURIComponent(url.split("/").pop() ?? "")
}
