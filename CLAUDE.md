# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Portfolio site + custom CMS for Art Costa, a Vermont cardboard sculptor. Next.js 16 App Router, React 18, TypeScript, Tailwind CSS 4, Supabase (Postgres + Auth + Storage). Deployed on Vercel via GitHub Actions — every push to `main` deploys to production at artcostasculpture.com (see "Git and deployment").

## Commands

```bash
npm run dev      # dev server on :3000
npm run build    # production build — the only real verification gate (see below)
npm start        # serve the production build
npm run lint     # next lint
```

Node 24+ is required (`engines` field, pinned in `.nvmrc`). Run `nvm use` first if switching projects.

There is **no test suite**. `npm run build` is the verification step — it typechecks the whole app. Always run it before claiming a change works; TypeScript errors in server actions and `params` promises are the most common breakage.

Both `bun.lock` and `package-lock.json` are committed. npm is the source of truth (Vercel builds with it) — use npm and don't regenerate `bun.lock`.

## Git and deployment (GitHub Actions → Vercel)

Deploys run from GitHub Actions with the Vercel CLI (`vercel pull` → `vercel build` → `vercel deploy --prebuilt`), not from Vercel's own Git integration:

- `.github/workflows/deploy-preview.yml` — every pull request gets a preview deployment (re-runs on each push to the PR branch).
- `.github/workflows/deploy-production.yml` — every push to `main` deploys to production (artcostasculpture.com).

Workflow for changes:

1. Never commit directly to `main` — a push there is a production deploy. Branch first (`feat/…`, `fix/…`, `chore/…`, `ci/…`).
2. Run `npm run build` locally, then push the branch and open a PR with `gh pr create`.
3. Check the preview run: `gh pr checks <n> --watch`, or `gh run list` / `gh run view <id> --log-failed`. The preview URL is at the end of the `vercel deploy` step's log.
4. Merge only when the preview succeeds (`gh pr merge <n> --squash --delete-branch`), then watch the production run with `gh run watch`. Merging is a production release — confirm with the user before merging unless they asked for it.

Notes:

- Repo secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` drive both workflows. Environment variables (Supabase keys, FormSubmit URL) live in the Vercel project and are fetched by `vercel pull` — add new env vars in Vercel, not in GitHub.
- CI uses the Node version in `.nvmrc`. Bump it together with `engines` in `package.json`.
- Pushing changes under `.github/workflows/` needs a token with the `workflow` scope. If `git push` hangs on credentials, push via gh's helper: `git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push`.
- You cannot approve your own PR on GitHub; "ship it" means merge.

## Environment

`.env.local` (gitignored) must define:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_FORMSUBMIT_URL`

Note: the README's env section is stale — it lists `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `FORMSUBMIT_URL`. The code reads the three names above. No service-role key is used anywhere; all writes go through the authenticated user's session and RLS.

### Local Supabase (development database)

Local dev runs against a private Supabase stack in Docker (OrbStack), not production. Needs the Supabase CLI, logged in and linked to project `felykcptdmtsqsblrrnu`.

```bash
./scripts/pull-dev-data.sh   # read-only copy of prod content -> supabase/seed.sql + supabase/images/ (both gitignored; excludes contact_submissions)
supabase start               # first run applies migrations, seed, and uploads images
supabase db reset            # rebuild local DB from migrations + seed
```

Local `.env.local` points at `http://127.0.0.1:54321` with the local publishable key (`supabase status` prints it). Local Studio is http://127.0.0.1:54323 — create admin users there. `next.config.mjs` allows images from the local stack only when `NODE_ENV === 'development'`.

`supabase/migrations/*_remote_schema.sql` is the baseline captured from production (public schema + `sculpture-images` storage policies). Supabase CLI v3 asks for confirmation before any command touches the hosted project; in agent runs, use `--read-only` for queries and ask the user before `--yes`.

Supabase storage hostname is allowlisted in `next.config.mjs` `images.remotePatterns` — a new Supabase project means editing that. Server Actions have a 12mb body limit set there for image uploads.

## Architecture

### Two route groups, two data paths

`app/(public)/*` — anonymous, cached, SEO-heavy. **All public reads go through `lib/data.ts`.** Never query Supabase directly from a public page.

`app/admin/*` — authenticated CMS. Server Components create a per-request cookie-bound client via `utils/supabase/server.ts` and query directly; mutations live in colocated `actions.ts` files.

`app/login/*` — email/password sign-in via `supabase.auth.signInWithPassword`.

### The caching layer (`lib/data.ts`)

Every public read is an `unstable_cache`-wrapped function using `createCacheableClient()` — a cookie-less Supabase client, safe only because it reads public data. Cache entries have `revalidate: 3600` and one of three tags: `artworks`, `images`, `exhibitions`, `site-content`.

**Any admin mutation that changes public content must call `revalidateTag(<tag>, 'max')`** or the public site serves stale data for up to an hour. Note the Next 16 two-argument form — `revalidateTag('artworks', 'max')`. Omitting the second argument is a build error.

`getAboutContent` / `getContactInfo` / `getHomeContent` return hardcoded defaults when the `site_content` row is missing, so pages never blank out. Keep that fallback behavior when adding content types.

### Auth

**`app/admin/layout.tsx` is the actual security boundary** — it calls `supabase.auth.getUser()` and redirects to `/login`. `middleware.ts` → `utils/supabase/middleware.ts` only refreshes the session cookie; its redirect branch includes `!pathname.startsWith('/')`, which is never true, so it never redirects. Don't rely on middleware to gate a new protected route; put it under `app/admin/` or add its own layout check.

Server actions that touch storage re-verify with `supabase.auth.getUser()` before writing (see `app/admin/actions.ts`). Follow that — actions are public HTTP endpoints, the layout check doesn't protect them.

### Data model (Supabase)

- `artworks` — `id`, `title`, `description`, `year`, `folder_path`, `display_order`. `folder_path` is both the storage folder name and the public URL slug (`/(public)/[sculptureName]`). Ordering is `display_order ASC NULLS LAST, id ASC`; drag-and-drop reorder is `reorderArtworks` in `app/admin/actions.ts`.
- `exhibitions`
- `site_content` — one row per `type` (`about` | `home` | `contact`), payload in a JSONB `content` column. Adding an editable field means changing the JSON shape, the type in `types/site-content.ts`, the getter in `lib/data.ts`, and the admin form/action.
- `contact_submissions` — read/managed at `/admin/submissions`.
- Storage bucket `sculpture-images`, one folder per artwork's `folder_path`.

Migrations live in `supabase/migrations/` (timestamped; create with `supabase migration new <name>`). The baseline `*_remote_schema.sql` was captured from production on 2026-11-14; earlier changes were made by hand in the dashboard. `docs/migrations/` is a historical one-off already reflected in the baseline — write new ones to `supabase/migrations/` only.

### Form → action → toast pattern

Admin forms are `'use client'` components that take server-fetched data as props and pass a handler to `<form action={...}>`. Inside: `useTransition`, a `toast.loading()` id, then `toast.success`/`toast.error` on the same id. Server actions return `{ success: boolean; message?: string }` rather than throwing. Match this shape in new actions.

### Toasts — two systems

`sonner` (via `<Toaster>` in the root layout) is the standard; use `import { toast } from 'sonner'`. The custom context in `components/Toast.tsx` is legacy and only still used by `app/(public)/contact/ContactForm.tsx`. Use sonner for anything new.

### Styling

Tailwind CSS 4, CSS-first config — the theme lives in `@theme` inside `app/globals.css`. **There is no `tailwind.config.ts`**, despite `components.json` pointing at one. Add colors, fonts, and animations as CSS variables in `globals.css`. Semantic tokens (`bg-background`, `text-foreground`, `border-border`, `bg-card`, `text-muted-foreground`) are used throughout — prefer them over raw color utilities. Body font is Chivo (Google Fonts import); Geist Sans/Mono are local variable fonts in `app/fonts/`.

shadcn/ui is configured (`components.json`, `components/ui/`) with the Lucide icon set.

### SEO

`app/layout.tsx` carries site-wide metadata, JSON-LD `@graph` (Person / ArtGallery / WebSite / LocalBusiness), Google Analytics, and the Search Console verification tag. Sculpture detail pages add their own `generateMetadata` and per-artwork JSON-LD. `app/sitemap.ts` and `app/robots.ts` are generated routes. Changing artwork URL structure means updating both the sitemap and the JSON-LD.

## Conventions

- `@/*` path alias maps to the repo root.
- Route `params` are Promises (Next 16) — `const { sculptureName } = await params`.
- Server actions are colocated `actions.ts` beside the page that uses them, `'use server'` at the top.
- `@typescript-eslint/no-explicit-any` is disabled; caught errors are typed `err: any` and logged with `console.error` before returning a failure result.
- Implementation plans go in `docs/plans/` named `YYYY-MM-DD-topic.md`.

## MCP servers and plugins

Configured in `.mcp.json` (gitignored, so each developer sets up their own):

- **shadcn** (`npx shadcn@latest mcp`) — browse and install shadcn/ui components from within a session. Already enabled in `.claude/settings.local.json`. It can be slow to start and sometimes times out on connect; retry or restart the session.

Worth adding for this project:

- **Supabase MCP** (`@supabase/mcp-server-supabase`) — inspect table schemas, run read-only SQL, and check RLS policies without leaving the session. The single biggest gap right now, since the schema is only discoverable by reading queries scattered across `lib/data.ts` and the admin actions.
- **Context7** — fetches current library docs. Useful here because Next 16 and Tailwind 4 both changed APIs recently (the `revalidateTag` second argument, CSS-first theming) and older docs are actively misleading.
- **Vercel MCP** — check deployment status and build logs beyond what `gh run view` shows.
- **Chrome/Playwright MCP** — drive the local dev server to verify visual and interaction changes; there are no tests, so browser verification is the only way to confirm UI behavior.
