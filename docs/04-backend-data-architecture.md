# Backend and Data Architecture

## Primary Backend

Supabase is the recommended production backend because it covers:

- Postgres database
- Auth
- Storage
- Row Level Security
- Realtime events if needed later

Firebase Functions are included for private OpenAI calls, contact intake, analytics ingestion, and rate limiting. Supabase remains the CMS/auth/storage source of truth.

## Collections

- `projects`: project case studies, media, technologies, metrics, links.
- `project_tasks`: lightweight admin project-management tasks.
- `experiences`: roles, companies, achievements, date ranges, logos.
- `skills`: categorized skills, proficiency, icon metadata.
- `certifications`: issuer, credential URL, certificate media.
- `testimonials`: quote, author, role, company, avatar.
- `blog_posts`: markdown content, SEO fields, tags, categories, status.
- `achievements`: awards, launches, talks, milestones.
- `timeline_events`: unified career timeline.
- `social_links`: profile URLs and icon names.
- `resume_assets`: active resume URL and version history.
- `contact_profiles`: contact, booking, social, availability, and location data.
- `chatbot_knowledge`: curated facts and embeddings-ready content.
- `analytics_events`: page views, CTA clicks, project opens, chat events.
- `contact_messages`: validated inbound contact form submissions.

## Implemented SQL Shape

The CMS tables use a consistent JSON-backed shape so the admin dashboard can edit every collection with one scalable editor:

```sql
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique,
  title text,
  data jsonb not null default '{}'::jsonb,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

The complete schema lives in `supabase/schema.sql` and creates the same shape for each editable collection.

## RLS Policy Direction

- Public read access for published portfolio content.
- Authenticated admin-only writes for all CMS collections.
- Storage objects are publicly readable from the portfolio buckets.
- Storage writes require authenticated admin access.
- Analytics and contact inserts go through Firebase Functions with rate limiting and service-role Supabase access.

## AI Chatbot RAG Flow

1. Fetch concise portfolio records from Supabase and/or local seed content.
2. Normalize records into fact blocks by collection.
3. Combine relevant facts with the visitor question and recent turns.
4. Send compact context to OpenAI from the secure Firebase Function.
5. Instruct the model to answer only from portfolio context and suggest direct contact when data is unavailable.
6. Return markdown to the frontend with progressive typing UI.

## Service Endpoints

- `POST /chat`: RAG chatbot Firebase Function.
- `POST /contact`: validated contact form Firebase Function.
- `POST /analytics`: event ingestion Firebase Function.
- Admin CRUD uses Supabase Auth, RLS, and browser client calls from the protected admin page.
