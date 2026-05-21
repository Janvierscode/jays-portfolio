# Deployment Guide

## Environment Variables

Create `.env.local` from `.env.example`.

Public frontend variables:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME="Your Name"
NEXT_PUBLIC_OWNER_NAME="Your Name"
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_CHAT_ENDPOINT=
NEXT_PUBLIC_CONTACT_ENDPOINT=
NEXT_PUBLIC_ANALYTICS_ENDPOINT=
NEXT_PUBLIC_GITHUB_USERNAME=
NEXT_PUBLIC_SPOTIFY_PROFILE_URL=
```

Private Firebase Function variables:

```bash
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.5
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
ALLOWED_ORIGINS=https://your-domain.com,http://localhost:3000
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Supabase Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Create storage buckets:
   - `portfolio-media`
   - `resume`
   - `certificates`
4. Create an admin user in Supabase Auth.
5. Add the public Supabase URL and anon key to `.env.local`.
6. Add the service role key only to Firebase Functions or secure server hosting.

## Vercel Deployment

Vercel is the recommended deployment target for the complete application. It supports the Next.js frontend and the included serverless API routes without requiring Firebase Functions.

1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Use the default framework preset for Next.js.
4. Use the default build command:

```bash
npm run build
```

5. Do not use `npm run build:static` on Vercel.
6. Add environment variables in Vercel Project Settings:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME="Your Name"
NEXT_PUBLIC_OWNER_NAME="Your Name"
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.5
SUPABASE_SERVICE_ROLE_KEY=
```

Leave these blank on Vercel unless you intentionally want to call an external backend:

```bash
NEXT_PUBLIC_CHAT_ENDPOINT=
NEXT_PUBLIC_CONTACT_ENDPOINT=
NEXT_PUBLIC_ANALYTICS_ENDPOINT=
NEXT_PUBLIC_STATIC_EXPORT=false
```

The app will use:

- `/api/chat` for the OpenAI portfolio assistant
- `/api/contact` for contact submissions
- `/api/analytics` for event ingestion

## OpenAI Chatbot Setup

On Vercel, the frontend calls `/api/chat` automatically. Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in Vercel environment variables.

For static-only hosting, the frontend calls `NEXT_PUBLIC_CHAT_ENDPOINT`; this should point to the deployed Firebase Function or another serverless backend.

```bash
cd functions
npm install
npm run build
firebase deploy --only functions
```

Set function secrets or environment variables in your Firebase project:

```bash
firebase functions:secrets:set OPENAI_API_KEY
```

Also configure `OPENAI_MODEL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `ALLOWED_ORIGINS` for the functions environment.

## GitHub Pages Static Export

GitHub Pages cannot securely run OpenAI API routes. For GitHub Pages, deploy the frontend statically and point chat/contact/analytics to Firebase Functions or another serverless backend.

```bash
npm run build:static
```

The static site exports to `out/`.

## Firebase Hosting

```bash
npm run build:static
firebase deploy --only hosting
```

Use Firebase Functions for dynamic chatbot, contact, and analytics endpoints.

## Google Cloud Static Hosting

```bash
npm run build:static
gcloud storage cp -r out/* gs://YOUR_BUCKET
```

Enable a load balancer or Cloud CDN for custom domains and HTTPS.

## Production Build

For Vercel or another host that supports Next.js server features:

```bash
npm run build
```

For static hosting:

```bash
npm run build:static
```

## Lighthouse Checklist

- Run `npm run lint`.
- Run `npm run typecheck`.
- Run `npm run build`.
- Test mobile and desktop pages.
- Verify reduced-motion mode.
- Verify keyboard navigation through nav, command palette, admin, and chat.
- Confirm Open Graph image and metadata.
- Confirm `robots.txt` and sitemap are reachable.
