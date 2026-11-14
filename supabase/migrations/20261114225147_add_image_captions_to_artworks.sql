-- Per-photo captions for each artwork's gallery, keyed by the image's
-- filename in storage (e.g. {"isopod-1-a.webp": "Giant Isopod"}).
-- Images live only in storage, so the captions ride along on the artwork row.

alter table public.artworks
  add column if not exists image_captions jsonb not null default '{}'::jsonb;
