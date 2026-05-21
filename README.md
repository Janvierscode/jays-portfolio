# Elite Dynamic Portfolio

A premium, cinematic portfolio web app built with Next.js, React, TypeScript, TailwindCSS, Framer Motion, Three.js, React Three Fiber, GSAP, Supabase, Vercel serverless routes, and OpenAI.

It includes a polished public portfolio, 3D hero, CMS-style admin dashboard, blog, project system, analytics surface, SEO, theme switching, command palette, chatbot assistant, Vercel-ready API routes, and optional static deployment support.

## Quick Start

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## What Is Included

- Cinematic responsive homepage
- Interactive 3D hero with graceful fallback
- Projects with filters, search, detail pages, metrics, media, and links
- Blog/insights with markdown rendering
- About, skills, experience, testimonials, achievements, timeline, and contact
- Floating AI assistant UI
- Command palette and keyboard shortcuts
- Dark/light themes with persistent state
- Admin dashboard with Supabase Auth guard
- CMS CRUD managers for portfolio resources
- Analytics dashboard surface
- Supabase SQL schema and RLS policies
- Firebase Functions for OpenAI chatbot, contact, and analytics ingestion
- Sitemap, robots, OpenGraph, structured data
- GitHub Pages and Firebase Hosting instructions

## Commands

```bash
npm run dev
npm run build
npm run build:static
npm run start
npm run lint
npm run typecheck
```

## Configure

Copy `.env.example` to `.env.local` and add your values.

```bash
cp .env.example .env.local
```

The app works with local seed data before Supabase is configured.

## Vercel Deployment

Vercel is the recommended host for the full application because it supports the Next.js app and serverless API routes in one deployment.

Use the normal build command:

```bash
npm run build
```

Do not use `npm run build:static` on Vercel. Static export is only for GitHub Pages or static-only hosting.

Add these environment variables in Vercel Project Settings:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME="Elite Portfolio"
NEXT_PUBLIC_OWNER_NAME="Your Name"
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.5
SUPABASE_SERVICE_ROLE_KEY=
```

Leave `NEXT_PUBLIC_CHAT_ENDPOINT`, `NEXT_PUBLIC_CONTACT_ENDPOINT`, and `NEXT_PUBLIC_ANALYTICS_ENDPOINT` blank on Vercel. The app will automatically use `/api/chat`, `/api/contact`, and `/api/analytics`.

## Personalize Content

The fastest path is:

1. Update `src/data/portfolio.ts` for an immediate static version.
2. Run `supabase/schema.sql` in Supabase.
3. Add your Supabase public env vars.
4. Sign in at `/admin`.
5. Use the CMS Studio to replace projects, skills, resume, testimonials, blog posts, and chatbot knowledge.

## Backend Services

First-party Next API routes are included for Vercel and other full Next.js hosts:

- `/api/chat`
- `/api/contact`
- `/api/analytics`

Firebase Functions are also included as an optional static-hosting backend for:

- OpenAI portfolio assistant
- contact form submission
- analytics ingestion
- input validation and rate limiting

Public static hosting never exposes private keys. For static-only deployments, point these frontend env vars to deployed function URLs:

```bash
NEXT_PUBLIC_CHAT_ENDPOINT=
NEXT_PUBLIC_CONTACT_ENDPOINT=
NEXT_PUBLIC_ANALYTICS_ENDPOINT=
```

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
