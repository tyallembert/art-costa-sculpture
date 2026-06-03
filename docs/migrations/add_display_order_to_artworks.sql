-- Run this in the Supabase SQL editor.
-- Adds a display_order column to artworks and backfills existing rows
-- using their current id order so nothing changes visually until you
-- drag-reorder in /admin.

alter table public.artworks
  add column if not exists display_order integer;

update public.artworks
set display_order = sub.rn
from (
  select id, row_number() over (order by id asc) as rn
  from public.artworks
) sub
where public.artworks.id = sub.id
  and public.artworks.display_order is null;

create index if not exists artworks_display_order_idx
  on public.artworks (display_order);
