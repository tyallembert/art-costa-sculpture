#!/usr/bin/env bash
# Copies production content into the local Supabase dev setup:
#   - public table rows -> supabase/seed.sql (contact_submissions excluded:
#     those are real visitors' messages)
#   - storage images    -> supabase/images/<bucket>/ (uploaded by objects_path
#     in supabase/config.toml)
# Both outputs are gitignored. Apply with `supabase db reset`.
#
# Read-only against production. Requires `supabase login` + `supabase link`.
set -euo pipefail

cd "$(dirname "$0")/.."

PROJECT_URL="https://felykcptdmtsqsblrrnu.supabase.co"
DEST="supabase/images"

echo "Dumping table data to supabase/seed.sql..."
supabase db dump --remote --data-only --schema public \
  --exclude public.contact_submissions \
  -f supabase/seed.sql < /dev/null

echo "Downloading images to $DEST..."
supabase db query --remote --read-only -o json \
  "select bucket_id, name from storage.objects
   where bucket_id in ('sculpture-images', 'other-images')
     and name not like '%.emptyFolderPlaceholder'" < /dev/null 2>/dev/null |
node -e '
  let s = ""; process.stdin.on("data", d => s += d).on("end", () => {
    const out = JSON.parse(s.slice(s.indexOf("{")));
    for (const r of out.rows ?? out) console.log(r.bucket_id + "\t" + r.name);
  });' |
while IFS=$'\t' read -r bucket name; do
  file="$DEST/$bucket/$name"
  [ -f "$file" ] && continue
  mkdir -p "$(dirname "$file")"
  encoded=$(node -e 'console.log(process.argv[1].split("/").map(encodeURIComponent).join("/"))' "$name")
  curl -fsS "$PROJECT_URL/storage/v1/object/public/$bucket/$encoded" -o "$file"
  echo "  $bucket/$name"
done

echo "Done. $(find "$DEST" -type f | wc -l | tr -d ' ') files in $DEST"
