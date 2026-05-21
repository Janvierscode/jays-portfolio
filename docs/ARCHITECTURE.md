# Elite Portfolio Architecture

## 1. Product Architecture

This portfolio is designed as a premium static-first Next.js application with optional managed backend services. The public experience can be exported for GitHub Pages, Firebase Hosting, or Google Cloud static hosting. Dynamic features are activated through Supabase and Firebase Functions when environment variables are present.

The architecture keeps the public site fast and resilient:

- Public pages render from local seed data by default.
- Supabase powers live CMS content, authentication, storage, and admin CRUD.
- Vercel serverless routes host private server work such as OpenAI chatbot calls, contact submissions, analytics ingestion, and rate limiting.
- Firebase Functions remain available as an optional backend for static-only hosting.
- The frontend never exposes private OpenAI keys.
- Every dynamic feature has a graceful fallback so the site still works when exported statically.

## 2. Runtime Layers

### Public Web App

- Next.js App Router
- React Server Components where useful
- Client islands for motion, 3D, command palette, theme, chatbot, admin tools
- TailwindCSS design system
- Framer Motion, GSAP, Three.js, React Three Fiber
- Static export compatible public routes

### Admin Studio

- Supabase Auth session guard
- CRUD managers for projects, experience, skills, certifications, testimonials, blog posts, social links, resume, achievements, timeline, contact info, chatbot knowledge, and project tasks
- JSON-first editable records with schema-aware helpers
- Supabase Storage integration for media and resume URLs
- Analytics dashboard connected to Supabase/Firebase ingestion

### Backend Services

- Supabase Postgres with RLS as the source of truth
- Supabase Storage buckets for project media, certificates, resume, and profile assets
- Next API routes for private OpenAI requests, contact submissions, and analytics writes on Vercel
- Firebase Functions as an optional static-hosting backend
- Optional contact endpoint for email provider integration

## 3. Folder Structure

```txt
.
|-- docs/
|   |-- ARCHITECTURE.md
|   `-- DEPLOYMENT.md
|-- functions/
|   `-- src/
|       `-- index.ts
|-- public/
|   |-- robots.txt
|   `-- site.webmanifest
|-- src/
|   |-- app/
|   |-- components/
|   |-- config/
|   |-- data/
|   |-- hooks/
|   |-- lib/
|   `-- types/
`-- supabase/
    `-- schema.sql
```

## 4. UI/UX Design System

The visual system is built for a cinematic developer/designer portfolio: dark by default, elegant in light mode, high contrast, precise spacing, and motion that feels premium rather than noisy.

### Principles

- The homepage starts with the actual portfolio experience, not a landing-page preamble.
- The hero is cinematic and interactive, with 3D depth and clear professional positioning.
- Content sections feel editorial, spacious, and high-signal.
- Admin surfaces are dense, quiet, and operational, closer to Linear than a marketing page.
- Motion is layered: page transitions, scroll reveals, magnetic CTAs, animated counters, 3D parallax, and subtle cursor feedback.
- Accessibility is non-negotiable: semantic regions, keyboard navigation, reduced-motion fallbacks, visible focus, readable contrast.

### Foundations

- Color tokens are HSL CSS variables.
- Radius uses compact 8px cards for work surfaces and larger cinematic containers only where appropriate.
- Typography uses system fonts for performance and reliability.
- Layout uses container queries, fluid spacing, fixed aspect ratios, and stable grid tracks.
- Components follow ShadCN-style primitives and class conventions.

## 5. Backend/Data Architecture

Supabase tables are organized around CMS resources:

- `projects`
- `project_tasks`
- `experiences`
- `skills`
- `certifications`
- `testimonials`
- `blog_posts`
- `social_links`
- `resume_assets`
- `achievements`
- `timeline_events`
- `contact_profiles`
- `chatbot_knowledge`
- `analytics_events`

All tables include:

- `id`
- timestamps
- `published`
- `sort_order`
- JSON fields for extensibility where useful

RLS policy model:

- Public can read published records.
- Authenticated admin users can perform CRUD.
- Private service keys are only used in Firebase Functions or server environments.

## 6. AI Chatbot Architecture

The chatbot is a lightweight RAG-style assistant:

1. The frontend collects the visitor question and recent chat turns.
2. Firebase Function retrieves relevant portfolio records from Supabase.
3. The function builds a compact knowledge context from projects, skills, experience, blog, resume, contact, and custom chatbot knowledge.
4. OpenAI generates a conversational answer using a portfolio-specific system prompt.
5. The frontend renders markdown, typing states, suggested prompts, and a graceful fallback when the endpoint is not configured.

The default model is configurable with `OPENAI_MODEL`. The fallback recommendation is `gpt-5.5` where available, based on bundled OpenAI docs guidance in this environment.

## 7. Performance Strategy

- Static-first rendering
- Client components only where interactivity is needed
- Dynamic import for the 3D scene
- Reduced-motion and low-power fallbacks
- CSS-driven gradients and lighting where cheaper than canvas
- Responsive image slots and lazy media
- Minimal public JavaScript for content sections
- No private backend dependency for first paint
- Lighthouse targets: Performance 95+, Accessibility 95+, SEO 100, Best Practices 100

## 8. Security Strategy

- OpenAI key kept in Firebase Functions or equivalent serverless backend
- Supabase RLS protects all writes
- Admin UI uses Supabase Auth
- Contact/chat endpoints validate and rate-limit inputs
- Environment variables are separated into public and private namespaces
- Static export mode never embeds secrets
