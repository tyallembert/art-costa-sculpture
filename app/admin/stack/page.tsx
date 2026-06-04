import { Fraunces } from 'next/font/google';
import { ArrowRight } from 'lucide-react';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
});

export const metadata = {
  title: 'Anatomy | Art Costa Sculptures Admin',
};

type Piece = {
  num: string;
  name: string;
  role: string;
  desc: string;
  href: string;
};

type Group = {
  name: string;
  caption: string;
  pieces: Piece[];
};

const groups: Group[] = [
  {
    name: 'Framework',
    caption: 'The languages and libraries the site is written in.',
    pieces: [
      {
        num: '01',
        name: 'Next.js 16',
        role: 'React framework',
        desc: 'A framework built on top of React. Provides the file-based router, server-side rendering, image optimization, caching, and the server actions used to save edits from this admin.',
        href: 'https://nextjs.org',
      },
      {
        num: '02',
        name: 'React 18',
        role: 'UI library',
        desc: 'The library used to build the user interface. Pages are mostly server components (rendered on the server) with client components only where interactivity is needed.',
        href: 'https://react.dev',
      },
      {
        num: '03',
        name: 'TypeScript',
        role: 'Language',
        desc: 'A typed superset of JavaScript. Every data shape — artworks, exhibitions, submissions, form payloads — is defined as a type, so mismatches are caught at build time instead of in production.',
        href: 'https://www.typescriptlang.org',
      },
      {
        num: '04',
        name: 'Tailwind CSS 4',
        role: 'Styling',
        desc: 'A utility-first CSS framework. Colors, spacing, and typography are configured with CSS variables in globals.css, which lets light and dark themes share the same set of design tokens.',
        href: 'https://tailwindcss.com',
      },
      {
        num: '05',
        name: 'shadcn/ui',
        role: 'Component system',
        desc: 'A collection of accessible React components (dropdowns, dialogs, avatars, and more) built on Radix UI primitives. Components are copied into the codebase under components/ui, so they can be styled and customized to match the site.',
        href: 'https://ui.shadcn.com',
      },
    ],
  },
  {
    name: 'Database & Backend',
    caption: 'Where content and uploaded images are stored.',
    pieces: [
      {
        num: '06',
        name: 'Supabase',
        role: 'Backend platform',
        desc: 'A single hosted service that provides the database, authentication, and file storage. The admin login, the site content tables, and the sculpture image uploads all live here.',
        href: 'https://supabase.com',
      },
      {
        num: '07',
        name: 'PostgreSQL',
        role: 'Database engine',
        desc: 'The relational database that backs Supabase. Holds the artworks, exhibitions, site_content, and contact_submissions tables. Row Level Security policies enforce that only authenticated admins can write.',
        href: 'https://www.postgresql.org',
      },
    ],
  },
  {
    name: 'Hosting & Deployment',
    caption: 'How the site gets onto the public internet.',
    pieces: [
      {
        num: '08',
        name: 'Vercel',
        role: 'Hosting',
        desc: 'Runs the Next.js application on a global edge network. Builds and deploys the site automatically whenever new code is pushed to the main branch.',
        href: 'https://vercel.com',
      },
      {
        num: '09',
        name: 'GitHub',
        role: 'Source control & CI',
        desc: 'Stores the source code in a Git repository. A push to the main branch triggers Vercel to build and deploy a new version of the site.',
        href: 'https://github.com',
      },
      {
        num: '10',
        name: 'Squarespace Domains',
        role: 'Domain registrar',
        desc: 'Where the artcostasculpture.com domain is registered. DNS records configured here point the domain at Vercel\u2019s servers.',
        href: 'https://www.squarespace.com/domains',
      },
    ],
  },
  {
    name: 'Analytics & SEO',
    caption: 'Third-party services that measure traffic and search visibility.',
    pieces: [
      {
        num: '11',
        name: 'Google Analytics 4',
        role: 'Traffic analytics',
        desc: 'Tracks anonymous page views, traffic sources, and engagement metrics. The script loads after the page becomes interactive so it does not slow down the initial render.',
        href: 'https://analytics.google.com',
      },
      {
        num: '12',
        name: 'Google Search Console',
        role: 'Search performance',
        desc: 'Reports how the site appears in Google search results. Used to submit the sitemap.xml, monitor indexing coverage, and review Core Web Vitals.',
        href: 'https://search.google.com/search-console',
      },
    ],
  },
];

const flow = [
  {
    tag: 'Visitor',
    label: 'A browser requests a page',
    detail: 'Someone visits artcostasculpture.com or clicks an internal link.',
  },
  {
    tag: 'DNS',
    label: 'The domain resolves to Vercel',
    detail: 'DNS records at Squarespace point the domain to Vercel\u2019s servers.',
  },
  {
    tag: 'Edge',
    label: 'Vercel handles the request',
    detail: 'The nearest Vercel edge node either serves a cached version of the page or forwards the request to a server function.',
  },
  {
    tag: 'Server',
    label: 'Next.js renders the page',
    detail: 'A React server component runs on the server. It calls helper functions in lib/data.ts to fetch the data it needs.',
  },
  {
    tag: 'Database',
    label: 'Supabase returns the data',
    detail: 'Postgres returns the requested rows (sculptures, exhibitions, site content) and Supabase Storage returns the image URLs.',
  },
  {
    tag: 'Response',
    label: 'HTML is sent back',
    detail: 'Next.js streams the finished HTML through Vercel to the browser, where the page is displayed.',
  },
];

const totalPieces = groups.reduce((n, g) => n + g.pieces.length, 0);

export default function StackPage() {
  return (
    <div className={`${fraunces.variable} relative max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-20`}>
      {/* Decorative blueprint dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* HERO */}
      <section className="relative pb-20 md:pb-28 border-b border-dashed border-foreground/15">
        <div className="flex items-center justify-between text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-10 md:mb-14">
          <span>&#8470; 01 &mdash; Overview</span>
          <span className="hidden md:inline-block">artcostasculpture.com</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-8xl leading-[0.95] tracking-tight font-medium">
          <span className="block">How this site</span>
          <span className="block">
            is&nbsp;
            <span
              style={{ fontFamily: 'var(--font-fraunces)' }}
              className="italic font-light"
            >
              built.
            </span>
          </span>
        </h1>

        <div className="mt-12 md:mt-16 grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-7">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              This page documents the technologies used to build artcostasculpture.com, what
              each one does, and how they fit together. Use it as a reference if you want to
              understand what is running behind the public site and this admin panel.
            </p>
          </div>
          <div className="md:col-span-5 md:pl-10 md:border-l border-dashed border-foreground/20">
            <dl className="space-y-3.5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground tracking-wide">Domain</dt>
                <dd className="font-medium text-right">artcostasculpture.com</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground tracking-wide">Framework</dt>
                <dd className="font-medium text-right">Next.js 16 (App Router)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground tracking-wide">Hosted on</dt>
                <dd className="font-medium text-right">Vercel</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground tracking-wide">Database</dt>
                <dd className="font-medium text-right">Supabase (PostgreSQL)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground tracking-wide">Deployments</dt>
                <dd className="font-medium text-right">automatic, on Git push</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* FLOW DIAGRAM */}
      <section className="py-20 md:py-28 border-b border-dashed border-foreground/15">
        <div className="flex items-center justify-between text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-6">
          <span>&#8470; 02 &mdash; How a page loads</span>
          <span className="hidden md:inline-block">six steps</span>
        </div>
        <h2 className="text-4xl md:text-6xl tracking-tight mb-3 leading-[1.05] font-medium">
          From request to&nbsp;
          <span
            style={{ fontFamily: 'var(--font-fraunces)' }}
            className="italic font-light"
          >
            response.
          </span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-16 leading-relaxed">
          A walk through what happens between a visitor opening the site and the page
          appearing in their browser.
        </p>

        <ol className="relative">
          {/* vertical dashed spine */}
          <div
            aria-hidden
            className="absolute top-6 bottom-6 left-[18px] md:left-[24px] border-l border-dashed border-foreground/30"
          />
          {flow.map((step, i) => (
            <li
              key={step.tag}
              className="relative pl-14 md:pl-20 pb-10 md:pb-12 last:pb-0"
            >
              {/* node */}
              <div className="absolute left-0 top-0 w-9 h-9 md:w-12 md:h-12 flex items-center justify-center border border-foreground bg-background rounded-full">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-base md:text-xl"
                >
                  {i + 1}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-2">
                <span className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground border border-foreground/30 px-2 py-0.5 rounded-full">
                  {step.tag}
                </span>
                <h3 className="text-xl md:text-2xl font-medium tracking-tight">{step.label}</h3>
              </div>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PIECES */}
      <section className="py-20 md:py-28 border-b border-dashed border-foreground/15">
        <div className="flex items-center justify-between text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-6">
          <span>&#8470; 03 &mdash; The technologies</span>
          <span className="hidden md:inline-block">
            {totalPieces} services &middot; {groups.length} categories
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl tracking-tight mb-3 leading-[1.05] font-medium">
          What powers the&nbsp;
          <span
            style={{ fontFamily: 'var(--font-fraunces)' }}
            className="italic font-light"
          >
            site.
          </span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-16 leading-relaxed">
          The core technologies the site depends on, grouped by what they do. Each card links
          out to the official documentation if you want to read more.
        </p>

        <div className="space-y-16 md:space-y-20">
          {groups.map((group) => (
            <div key={group.name}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-6 pb-3 border-b border-foreground/15">
                <h3
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="text-2xl md:text-3xl italic font-light"
                >
                  {group.name}
                </h3>
                <span className="text-sm text-muted-foreground">{group.caption}</span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {group.pieces.map((piece) => (
                  <a
                    key={piece.num}
                    href={piece.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col border border-foreground/15 rounded-xl p-5 md:p-6 transition-all duration-300 hover:border-foreground hover:-translate-y-0.5 hover:shadow-[0_8px_30px_-12px_hsl(var(--foreground)/0.18)] bg-background"
                  >
                    <div className="flex items-start justify-between mb-5">
                      <span
                        style={{ fontFamily: 'var(--font-fraunces)' }}
                        className="text-4xl italic font-light text-foreground/35 group-hover:text-foreground transition-colors duration-300"
                      >
                        {piece.num}
                      </span>
                      <span className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground pt-2.5">
                        {piece.role}
                      </span>
                    </div>
                    <h4 className="text-lg font-medium mb-2 tracking-tight">{piece.name}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                      {piece.desc}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.22em] uppercase font-medium opacity-50 group-hover:opacity-100 group-hover:gap-2.5 transition-all duration-300">
                      Documentation <ArrowRight className="w-3 h-3" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORKSHOP */}
      <section className="pt-20 md:pt-28">
        <div className="flex items-center justify-between text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-muted-foreground mb-6">
          <span>&#8470; 04 &mdash; How changes go live</span>
          <span className="hidden md:inline-block">two paths</span>
        </div>
        <h2 className="text-4xl md:text-6xl tracking-tight mb-3 leading-[1.05] font-medium">
          Updating the&nbsp;
          <span
            style={{ fontFamily: 'var(--font-fraunces)' }}
            className="italic font-light"
          >
            site.
          </span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-16 leading-relaxed">
          There are two ways the site changes: content edits made through this admin, and code
          changes made by a developer. They follow different paths.
        </p>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          <div className="border border-foreground/15 rounded-xl p-6 md:p-8 bg-background">
            <div className="flex items-baseline justify-between mb-6">
              <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                Path A
              </div>
              <span
                style={{ fontFamily: 'var(--font-fraunces)' }}
                className="italic text-base text-muted-foreground"
              >
                content edit
              </span>
            </div>
            <h3 className="text-2xl font-medium tracking-tight mb-3">Editing in this admin</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Used when changing text, images, exhibition entries, or sculpture details.
            </p>
            <ol className="space-y-4 text-sm">
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  i.
                </span>
                <span className="leading-relaxed">
                  You make a change in this admin and click Save.
                </span>
              </li>
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  ii.
                </span>
                <span className="leading-relaxed">
                  A Next.js server action writes the new values to the Supabase Postgres database.
                </span>
              </li>
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  iii.
                </span>
                <span className="leading-relaxed">
                  Next.js revalidates the cached pages that depend on the changed data.
                </span>
              </li>
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  iv.
                </span>
                <span className="leading-relaxed">
                  The next visitor sees the updated content. No redeploy is needed.
                </span>
              </li>
            </ol>
          </div>

          <div className="border border-foreground/15 rounded-xl p-6 md:p-8 bg-background">
            <div className="flex items-baseline justify-between mb-6">
              <div className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                Path B
              </div>
              <span
                style={{ fontFamily: 'var(--font-fraunces)' }}
                className="italic text-base text-muted-foreground"
              >
                code change
              </span>
            </div>
            <h3 className="text-2xl font-medium tracking-tight mb-3">Updating the code</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Used when adding features, fixing bugs, or changing how the site looks or behaves.
            </p>
            <ol className="space-y-4 text-sm">
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  i.
                </span>
                <span className="leading-relaxed">
                  A developer commits and pushes new code to the main branch on GitHub.
                </span>
              </li>
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  ii.
                </span>
                <span className="leading-relaxed">
                  Vercel detects the push, installs dependencies, and builds the site.
                </span>
              </li>
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  iii.
                </span>
                <span className="leading-relaxed">
                  TypeScript and lint checks run as part of the build. If anything fails, the deploy is rejected.
                </span>
              </li>
              <li className="flex gap-4">
                <span
                  style={{ fontFamily: 'var(--font-fraunces)' }}
                  className="italic text-foreground/40 w-6 flex-shrink-0"
                >
                  iv.
                </span>
                <span className="leading-relaxed">
                  If the build succeeds, the new version replaces the old one — usually within
                  a couple of minutes.
                </span>
              </li>
            </ol>
          </div>
        </div>

        {/* Footer index */}
        <div className="mt-20 md:mt-24 pt-6 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
          <span>End of overview</span>
          <span>Art Costa Sculpture &middot; admin</span>
        </div>
      </section>
    </div>
  );
}
