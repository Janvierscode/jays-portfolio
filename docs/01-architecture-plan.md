# Architecture Plan

## Product Goal

Build a premium, cinematic, dynamic portfolio web application with public content, protected editing workflows, AI-assisted discovery, analytics, SEO, and static-hosting compatibility.

## Core Architecture

- Framework: Next.js App Router with TypeScript.
- Rendering model: static-first public pages with optional Firebase Functions for chatbot, forms, and analytics.
- Styling: Tailwind CSS v4 tokens with a small component system inspired by shadcn/ui.
- Motion: Framer Motion for React state transitions, GSAP for scroll timelines, React Three Fiber and Three.js for the hero scene.
- Data: Supabase-first adapter with local seed fallback for static export and development.
- Auth: Supabase Auth for production admin access, with a guarded demo mode when credentials are absent.
- Storage: Supabase Storage for media, resumes, certificates, and project galleries.
- AI: Firebase HTTPS function that builds a compact RAG context from portfolio content stored in Supabase or local seed data.
- Deployment: supports standard Next hosting, Firebase Hosting, Google Cloud static hosting, and GitHub Pages static export with feature degradation.

## Application Surfaces

- Public marketing portfolio: hero, about, skills, experience, projects, blog, testimonials, achievements, contact, AI assistant.
- Project system: searchable/filterable project index and detail pages.
- Blog system: markdown/MDX-ready article model with tag/category metadata and reading-progress UI.
- Admin system: protected dashboard for editing portfolio data, media metadata, chatbot knowledge, and analytics.
- Service system: chatbot, contact, analytics events, storage uploads, and direct Supabase CMS CRUD.

## Data Flow

1. Public pages read content through a repository abstraction.
2. Repository selects Supabase when environment variables are present.
3. Repository falls back to local seed data for static export, preview, and GitHub Pages.
4. Admin writes from the protected browser session through Supabase Auth and RLS.
5. Chatbot composes relevant portfolio records into an answer prompt and returns markdown through Firebase Functions.
6. Analytics stores page views and interactions in Supabase, or no-ops for static export.

## Static Export Strategy

- Public pages, project pages, and blog pages are static-export friendly.
- Chatbot, contact, and analytics ingestion require Firebase Functions or an equivalent server runtime.
- For GitHub Pages, use local seed data and disable dynamic server features through environment flags.
- For Firebase Hosting or Google Cloud, deploy either static export or full server-backed Next depending on hosting target.

## Performance Strategy

- Lazy-load 3D scene and AI chat.
- Detect reduced motion, low-end devices, and coarse pointers.
- Disable expensive post-processing on low-performance devices.
- Keep animation transforms GPU-friendly.
- Prefer CSS gradients and procedural Three.js objects over heavy assets.
- Use optimized metadata, semantic structure, and structured data.

## Security Strategy

- Never expose service-role Supabase keys to the browser.
- Validate function input with Zod.
- Protect admin surfaces with Supabase Auth and RLS policies.
- Rate-limit chatbot and contact endpoints.
- Sanitize markdown-rendered chatbot/blog output.
- Store OpenAI key and Supabase secret keys in environment variables only.

## Scalability

- Domain data is normalized around collection names such as projects, skills, posts, experiences, testimonials, achievements, social links, resume, and profile.
- Public UI consumes typed content models rather than direct database rows.
- Admin forms use shared schema definitions, so validation remains consistent across client and server.
- New portfolio sections can be added by extending the content registry and admin collection config.
