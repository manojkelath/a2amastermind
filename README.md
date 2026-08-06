# A2A Mastermind

A premium editorial blog about agentic AI — written by the product managers,
project managers, architects, engineers, and designers building it. Next.js
15 (App Router) front end, content managed through an embedded Sanity Studio.

## Stack

- **Next.js** (App Router, RSC) + **TypeScript** + **Tailwind CSS**
- **Sanity** for content (Studio embedded at `/studio` — no separate app to host)
- Fonts: Fraunces (serif, headlines) + Inter (sans, body/UI)

## Design

Warm paper background, near-black ink text, a single rust accent color,
a fine dot-grid texture, drop caps on article intros, and understated
hover-underline links — built to feel like a serious editorial, not a
SaaS marketing site.

## Content model

- **Post** — title, slug, excerpt, cover image, rich body (headings, quotes,
  images, links), author reference, categories, published date, featured flag
- **Author** — name, slug, **role** (e.g. "AI Product Manager", "AI Architect",
  "Product Designer"), photo, bio — the role is shown as a byline badge
  everywhere the author appears
- **Category** — title, slug, description

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Create a Sanity project** at [sanity.io/manage](https://www.sanity.io/manage)
   (free tier is plenty). Note the Project ID.

3. **Configure environment variables**

   ```bash
   cp .env.local.example .env.local
   ```

   Fill in `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`
   (usually `production`). To use `npm run seed`, also add a write-access
   `SANITY_API_TOKEN` from your project's API settings.

4. **Seed launch content (optional but recommended)**

   ```bash
   npm run seed
   ```

   This creates 5 authors (one per discipline), 5 categories, and 5 full
   articles about agentic AI — one from each contributor's point of view.
   Cover images aren't seeded (they need real uploaded files); add them
   from the Studio for the full visual effect.

5. **Run the app**

   ```bash
   npm run dev
   ```

   - Blog: [http://localhost:3000](http://localhost:3000)
   - Studio (content editor): [http://localhost:3000/studio](http://localhost:3000/studio)

   Sign in to `/studio` with your Sanity account — no separate deployment
   needed, it's the same Next.js app.

## Adding an article

Go to `/studio` → **Posts** → **Create new**. Write the body with the block
editor (headings, quotes, images, links all supported), pick an author and
category, set a cover image, and publish. It appears on the site within the
minute (ISR revalidates every 60s), or immediately after a rebuild.

## Deploying

Works on any Next.js host (Vercel is simplest — `vercel --prod`). Set the
same environment variables from `.env.local` in your host's project settings.
The `/studio` route deploys as part of the same app, so there's nothing
separate to host for content editing.

## Project structure

```
sanity.config.ts              Studio config (schema, plugins, base path)
src/
  sanity/
    schemaTypes/               post, author, category, blockContent
    lib/                       client, image url builder, GROQ queries
    env.ts                     env var handling
  app/
    layout.tsx                 root layout, fonts, metadata
    (site)/                    public site (has Header/Footer)
      page.tsx                 home — hero, featured post, article grid
      blog/[slug]/page.tsx     article page
    studio/[[...tool]]/        embedded Sanity Studio route
  components/                  Header, Footer, PostCard, FeaturedPost,
                                PortableTextRenderer, AuthorCard, CategoryPill
scripts/seed.mjs               pushes launch content into Sanity
```
