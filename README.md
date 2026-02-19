# Art Costa Sculpture

Portfolio website for Art Costa, a Vermont-based sculptor creating art from recycled cardboard.

**Live Site:** [artcostasculpture.com](https://www.artcostasculpture.com)

## Tech Stack

### Frontend

- **[Next.js 16](https://nextjs.org)** - React framework with App Router for server-side rendering, static generation, and API routes
- **[React 18](https://react.dev)** - UI component library
- **[TypeScript](https://www.typescriptlang.org)** - Type-safe JavaScript
- **[Tailwind CSS 4](https://tailwindcss.com)** - Utility-first CSS framework
- **[Radix UI](https://www.radix-ui.com)** - Accessible, unstyled UI primitives (Dialog, Dropdown Menu, Avatar)
- **[shadcn/ui](https://ui.shadcn.com)** - Re-usable components built on Radix UI
- **[Lucide React](https://lucide.dev)** - Icon library

### Backend & Database

- **[Supabase](https://supabase.com)** - PostgreSQL database with built-in authentication
  - Stores sculpture data, exhibitions, site content, and contact form submissions
  - Row Level Security (RLS) policies protect data access
  - Admin authentication for the CMS

## Infrastructure & Deployment

### Hosting - Vercel

The site is hosted on [Vercel](https://vercel.com), which provides:
- Automatic deployments on every push to `main`
- Edge network for fast global delivery
- Serverless functions for API routes
- Automatic HTTPS and SSL certificates
- Preview deployments for pull requests

### Domain - Squarespace

The domain `artcostasculpture.com` is registered through Squarespace Domains. DNS is configured to point to Vercel's servers using:
- A records for the apex domain
- CNAME records for the `www` subdomain

### CI/CD - GitHub

The repository is hosted on GitHub. The deployment pipeline works as follows:
1. Push code to the `main` branch
2. Vercel automatically detects the push via GitHub integration
3. Vercel builds the Next.js application
4. If the build succeeds, the new version is deployed to production
5. Preview deployments are created for pull requests

### Database - Supabase

[Supabase](https://supabase.com) provides the PostgreSQL database:
- **sculptures** - Artwork data (title, description, images, dimensions)
- **exhibitions** - Past and upcoming exhibitions
- **site_content** - Editable content for About, Home, and Contact pages
- **contact_submissions** - Form submissions from the contact page

Environment variables connect the app to Supabase:
- `NEXT_PUBLIC_SUPABASE_URL` - Database URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Public API key
- `SUPABASE_SERVICE_ROLE_KEY` - Server-side key for admin operations

### Analytics - Google Analytics

Google Analytics 4 (GA4) is integrated to track:
- Page views and user sessions
- Traffic sources and referrers
- User behavior and engagement

The tracking ID (`G-QHW64SJFPP`) is configured in the root layout and loads via `next/script` with the `afterInteractive` strategy to avoid blocking page load.

### SEO - Google Search Console

Google Search Console is configured for:
- Sitemap submission (`/sitemap.xml`)
- Search performance monitoring
- Index coverage tracking
- Core Web Vitals reporting

Site verification is done via a meta tag in the page metadata.

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Environment Variables

Create a `.env.local` file with:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
FORMSUBMIT_URL=your_formsubmit_endpoint
```

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── (public)/           # Public-facing pages
│   ├── page.tsx        # Home page
│   ├── work/           # Sculpture gallery
│   ├── about/          # About the artist
│   ├── exhibitions/    # Exhibitions list
│   └── contact/        # Contact form
├── admin/              # Admin CMS pages (protected)
│   ├── work/           # Manage sculptures
│   ├── home/           # Edit home content
│   ├── about/          # Edit about content
│   ├── exhibitions/    # Manage exhibitions
│   ├── contact/        # Edit contact info
│   └── submissions/    # View form submissions
└── layout.tsx          # Root layout with metadata & analytics

components/             # Reusable UI components
lib/                    # Utilities and data fetching
types/                  # TypeScript type definitions
```
