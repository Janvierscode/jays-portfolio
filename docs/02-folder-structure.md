# Folder Structure

```txt
portfolio/
  docs/
    01-architecture-plan.md
    02-folder-structure.md
    03-ui-ux-design-system.md
    04-backend-data-architecture.md
  public/
    icons/
    media/
  src/
    app/
      admin/
        page.tsx
      blog/
        [slug]/
          page.tsx
        page.tsx
      projects/
        [slug]/
          page.tsx
        page.tsx
      globals.css
      layout.tsx
      page.tsx
      robots.ts
      sitemap.ts
    components/
      admin/
      chat/
      command/
      home/
      layout/
      providers/
      sections/
      three/
      theme/
      ui/
    config/
      site.ts
      navigation.ts
    data/
      portfolio.ts
    hooks/
    lib/
      analytics/
      auth/
      content/
      supabase/
      seo/
      utils/
    styles/
    types/
  .env.example
  components.json
  next.config.ts
  package.json
  README.md
```

## Folder Responsibilities

- `src/app`: routes, metadata, sitemap, robots, and route-level pages.
- `src/components/sections`: public portfolio sections.
- `src/components/admin`: dashboard, forms, editor surfaces, and analytics panels.
- `src/components/three`: React Three Fiber scenes and low-end fallbacks.
- `src/components/chat`: chatbot shell, prompt suggestions, markdown output, and typing UI.
- `src/components/ui`: reusable primitives based on shadcn conventions.
- `src/data`: local fallback content used for development and static export.
- `src/lib/content`: content repository abstraction, collection registry, and RAG helpers.
- `src/lib/supabase`: browser/server Supabase clients.
- `src/lib/auth`: reserved for auth helpers as the admin surface grows.
- `src/lib/analytics`: event definitions and tracking helpers.
- `docs`: generated architecture, design, backend, and deployment planning.
