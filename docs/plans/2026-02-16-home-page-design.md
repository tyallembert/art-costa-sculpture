# Home Page Design

## Overview

Transform the current gallery-only home page into a proper landing page that introduces Art Costa, showcases recent work, and connects visitors to social media and extended galleries.

## Structure

1. **Hero** - Full-viewport video
2. **Brief Intro** - Short text about the art
3. **Newest Work** - 3 recent sculptures
4. **Instagram Feed** - Live feed preview
5. **Flickr Gallery** - Extended gallery link

## Navigation Change

- Move current gallery grid from `/` to `/work`
- "Work" nav link points to `/work`
- Home (`/`) becomes this landing page

---

## Section Details

### 1. Hero

- Full viewport height (100vh) video background
- Video: `/public/hero-video.mp4` (MP4, H.264, muted autoplay, looping)
- Dark gradient overlay (transparent → ~40% black at bottom)
- Poster image fallback while loading
- Content overlay:
  - "Art Costa" - large bold typography
  - "Cardboard Sculptor | Putney, Vermont" - tagline
  - Optional scroll indicator

### 2. Brief Intro

- Centered text, max-width ~800px
- Headline: "Transforming Cardboard into Art" (or similar)
- 2-3 sentences about sustainable materials, unique medium, Vermont roots
- Optional "Learn More" link to About page
- Keep under 50 words for impact

### 3. Newest Work (3 Projects)

- Section heading: "Recent Work"
- 3 cards in a row (stacks on mobile)
- Each card:
  - Primary image filling card
  - Title overlaid at bottom
  - Year badge
  - Link to sculpture detail page
  - Hover: subtle scale + shadow
- Query 3 most recent artworks by `created_at`
- "View All Work →" button linking to `/work`

### 4. Instagram Feed

- Section heading: "Follow the Journey"
- Grid of 6 recent posts (3×2 responsive)
- Each post image links to Instagram
- Handle: `@artcostasculpture`
- Follow button linking to profile

**Technical:**
- Instagram Graph API with server-side fetch
- Cache responses, revalidate hourly
- Requires Meta Developer App + long-lived access token
- Fallback: static callout with profile link until API configured

### 5. Flickr Extended Gallery

- Section heading: "More to Explore"
- Text: "View additional photos in the Brattleboro Museum collection"
- 3-4 static thumbnail images (user-provided)
- Button: "View Full Album on Flickr →"
- Link: https://www.flickr.com/photos/brattmuseum/albums/72177720312063835/
- Subtle background color to distinguish section

---

## Files to Create/Modify

1. `app/(public)/work/page.tsx` - New page with current gallery grid
2. `app/(public)/page.tsx` - Rewrite as landing page
3. `components/HeroVideo.tsx` - Video hero component
4. `components/RecentWork.tsx` - 3 project cards
5. `components/InstagramFeed.tsx` - Feed preview component
6. `components/FlickrGallery.tsx` - Flickr section component
7. `lib/instagram.ts` - Instagram API utilities
8. Add hero video to `/public/hero-video.mp4`

---

## Assets Needed from User

- [ ] Hero video file (MP4, H.264, ideally under 10MB)
- [ ] Poster image for video fallback
- [ ] 3-4 Flickr thumbnail images (or URLs to use)
- [ ] Instagram API credentials (Meta Developer App setup)
- [ ] Intro text (or approve auto-generated from About content)
