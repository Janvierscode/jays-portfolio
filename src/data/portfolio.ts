import type { PortfolioData } from "@/types/content";

export const portfolioData: PortfolioData = {
  profile: {
    name: "Your Name",
    role: "Full-Stack Engineer, AI Builder, and Product Designer",
    tagline:
      "I design and ship intelligent digital products that feel fast, cinematic, and commercially sharp.",
    summary:
      "A multidisciplinary technologist blending frontend craft, scalable systems, AI workflows, and polished product thinking. Replace this seed content from the admin dashboard once Supabase is connected.",
    location: "Remote / Global",
    availability: "Open to selective product, AI, and design engineering collaborations",
    heroStatement:
      "Building elegant AI-native products, immersive interfaces, and production systems for ambitious teams.",
    highlights: [
      { label: "Products shipped", value: "32+", detail: "Across SaaS, AI, fintech, and creator tools" },
      { label: "Avg. Lighthouse", value: "98", detail: "Performance-focused frontends" },
      { label: "Revenue influenced", value: "$8.4M", detail: "Product and conversion work" },
      { label: "Years building", value: "7+", detail: "Design, engineering, and systems" }
    ]
  },
  contact: {
    email: "hello@example.com",
    location: "Remote / Global",
    availability: "Available for high-impact projects",
    timezone: "Africa/Harare",
    calendarUrl: "https://cal.com",
    socialLinks: [
      { label: "GitHub", href: "https://github.com", icon: "Github" },
      { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
      { label: "X", href: "https://x.com", icon: "Twitter" },
      { label: "Email", href: "mailto:hello@example.com", icon: "Mail" }
    ]
  },
  resume: {
    title: "Executive Portfolio Resume",
    url: "/resume.txt",
    updatedAt: "2026-05-20"
  },
  projects: [
    {
      id: "aurora-command",
      slug: "aurora-command",
      title: "Aurora Command",
      eyebrow: "AI Operations OS",
      description:
        "A command center for founders to monitor revenue, product signals, support load, and AI agent actions in real time.",
      longDescription:
        "Aurora Command is a premium operating layer for AI-native teams. It unifies product analytics, agent traces, issue triage, and executive reporting into a single cockpit optimized for fast decision loops.",
      category: "AI Product",
      status: "launched",
      featured: true,
      year: "2026",
      role: "Lead Product Engineer",
      technologies: ["Next.js", "Supabase", "OpenAI", "RAG", "Recharts", "Framer Motion"],
      tags: ["AI", "SaaS", "Analytics", "Automation"],
      media: [
        {
          type: "image",
          url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
          alt: "Analytics dashboard on monitors"
        }
      ],
      links: [
        { label: "Case Study", href: "/projects/aurora-command" },
        { label: "Live Demo", href: "https://example.com" },
        { label: "GitHub", href: "https://github.com" }
      ],
      challenges: [
        "Unify fragmented operational data without overwhelming executive users.",
        "Make AI agent behavior explainable enough for business-critical workflows.",
        "Keep the interface fluid while rendering dense real-time data."
      ],
      solutions: [
        "Designed progressive disclosure patterns and role-based dashboard views.",
        "Built retrieval summaries, trace cards, and confidence indicators.",
        "Split expensive charts into lazy client islands and cached server summaries."
      ],
      metrics: [
        { label: "Decision latency", value: "-42%" },
        { label: "Weekly ops reporting", value: "6h saved" },
        { label: "Activation lift", value: "+31%" }
      ],
      timeline: "8 weeks from concept to production pilot",
      sortOrder: 1,
      published: true
    },
    {
      id: "lumen-labs",
      slug: "lumen-labs",
      title: "Lumen Labs",
      eyebrow: "Creative Intelligence Platform",
      description:
        "An AI-assisted brand studio that generates campaign systems, landing pages, and design directions from strategy inputs.",
      longDescription:
        "Lumen Labs converts brand strategy into production-ready creative systems. The product combines structured prompts, editable design tokens, asset generation, and approval workflows.",
      category: "Design Engineering",
      status: "building",
      featured: true,
      year: "2026",
      role: "Design Engineer",
      technologies: ["React", "Three.js", "GSAP", "TailwindCSS", "Supabase", "Edge Functions"],
      tags: ["Design Systems", "Generative AI", "Brand", "Workflow"],
      media: [
        {
          type: "image",
          url: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1600&q=80",
          alt: "Design workspace with color swatches"
        }
      ],
      links: [
        { label: "Case Study", href: "/projects/lumen-labs" },
        { label: "Prototype", href: "https://example.com" }
      ],
      challenges: [
        "Balance generative output with brand consistency and editorial taste.",
        "Make advanced design operations approachable to non-designers."
      ],
      solutions: [
        "Created guardrailed prompt chains grounded in brand tokens.",
        "Built an interactive review canvas with reusable components and version history."
      ],
      metrics: [
        { label: "Concept speed", value: "12x" },
        { label: "Approval cycles", value: "-55%" },
        { label: "Reusable token coverage", value: "91%" }
      ],
      timeline: "Ongoing product build",
      sortOrder: 2,
      published: true
    },
    {
      id: "atlas-market",
      slug: "atlas-market",
      title: "Atlas Market",
      eyebrow: "Fintech Intelligence",
      description:
        "A high-performance investor research interface with custom watchlists, signal scoring, and explainable market briefs.",
      longDescription:
        "Atlas Market helps analysts move from scattered market updates to structured investment insight. It includes watchlists, alerts, explainable scoring, and AI-generated briefs.",
      category: "Fintech",
      status: "launched",
      featured: false,
      year: "2025",
      role: "Full-Stack Engineer",
      technologies: ["Next.js", "Postgres", "Prisma", "Redis", "OpenAI", "Stripe"],
      tags: ["Finance", "AI", "Data", "Subscriptions"],
      media: [
        {
          type: "image",
          url: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1600&q=80",
          alt: "Financial charts and trading interface"
        }
      ],
      links: [
        { label: "Case Study", href: "/projects/atlas-market" },
        { label: "Live Demo", href: "https://example.com" }
      ],
      challenges: [
        "Maintain perceived speed while aggregating volatile financial data.",
        "Prevent hallucinated financial claims in generated briefs."
      ],
      solutions: [
        "Built tiered caching and optimistic UI states.",
        "Grounded summaries in cited source snippets and deterministic metric calculations."
      ],
      metrics: [
        { label: "Report creation", value: "-68%" },
        { label: "Paid conversion", value: "+24%" },
        { label: "P95 page load", value: "1.4s" }
      ],
      timeline: "10-week build and launch",
      sortOrder: 3,
      published: true
    }
  ],
  experiences: [
    {
      id: "independent",
      company: "Independent Studio",
      role: "Principal Product Engineer",
      location: "Remote",
      start: "2023",
      end: "Present",
      summary:
        "Partner with founders and high-growth teams to design, build, and launch AI-native web products.",
      achievements: [
        "Led full-stack builds from strategy through production launch.",
        "Designed premium interfaces for technical and executive audiences.",
        "Integrated AI workflows across support, analytics, content, and operations."
      ],
      technologies: ["Next.js", "React", "TypeScript", "Supabase", "OpenAI", "Stripe"],
      sortOrder: 1,
      published: true
    },
    {
      id: "venture-lab",
      company: "Venture Lab",
      role: "Senior Frontend Engineer",
      location: "Hybrid",
      start: "2020",
      end: "2023",
      summary:
        "Built venture-backed SaaS products, design systems, dashboards, and conversion surfaces.",
      achievements: [
        "Created a reusable component system adopted across four products.",
        "Improved activation funnels through faster onboarding and clearer product storytelling.",
        "Mentored engineers on accessibility, animation performance, and design quality."
      ],
      technologies: ["React", "Node.js", "GraphQL", "Postgres", "Framer Motion"],
      sortOrder: 2,
      published: true
    }
  ],
  skills: [
    { id: "next", name: "Next.js", category: "Frontend", level: 96, featured: true, sortOrder: 1, published: true },
    { id: "react", name: "React", category: "Frontend", level: 97, featured: true, sortOrder: 2, published: true },
    { id: "typescript", name: "TypeScript", category: "Frontend", level: 94, featured: true, sortOrder: 3, published: true },
    { id: "three", name: "Three.js / R3F", category: "Creative Tech", level: 88, featured: true, sortOrder: 4, published: true },
    { id: "motion", name: "Framer Motion / GSAP", category: "Creative Tech", level: 91, featured: true, sortOrder: 5, published: true },
    { id: "supabase", name: "Supabase", category: "Backend", level: 90, featured: true, sortOrder: 6, published: true },
    { id: "ai", name: "OpenAI / RAG", category: "AI", level: 92, featured: true, sortOrder: 7, published: true },
    { id: "design", name: "Product Design", category: "Design", level: 89, featured: true, sortOrder: 8, published: true },
    { id: "perf", name: "Performance Engineering", category: "Engineering", level: 93, featured: true, sortOrder: 9, published: true },
    { id: "systems", name: "Design Systems", category: "Design", level: 91, featured: true, sortOrder: 10, published: true }
  ],
  certifications: [
    {
      id: "ai-product",
      title: "AI Product Engineering",
      issuer: "Independent Advanced Program",
      issuedAt: "2026",
      description:
        "Advanced study in applied LLM systems, retrieval, evaluation, and product integration.",
      sortOrder: 1,
      published: true
    },
    {
      id: "cloud",
      title: "Cloud Architecture",
      issuer: "Professional Certification",
      issuedAt: "2025",
      description:
        "Production deployment, observability, storage, security, and scalable architecture.",
      sortOrder: 2,
      published: true
    }
  ],
  testimonials: [
    {
      id: "maya",
      quote:
        "The product felt investor-ready from the first demo. Sharp thinking, gorgeous execution, and the kind of polish you usually only see from mature teams.",
      author: "Maya Chen",
      role: "Founder",
      company: "Northstar AI",
      sortOrder: 1,
      published: true
    },
    {
      id: "ethan",
      quote:
        "He can move between strategy, design detail, and production engineering without dropping quality. That range is rare.",
      author: "Ethan Brooks",
      role: "Partner",
      company: "Venture Studio",
      sortOrder: 2,
      published: true
    },
    {
      id: "amira",
      quote:
        "Our dashboard went from useful to unforgettable. The performance work alone changed how often the team used it.",
      author: "Amira Patel",
      role: "Head of Product",
      company: "SignalWorks",
      sortOrder: 3,
      published: true
    }
  ],
  blogPosts: [
    {
      id: "ai-native-products",
      slug: "ai-native-products",
      title: "Designing AI-Native Products That Users Actually Trust",
      excerpt:
        "A practical framework for shipping AI features that feel reliable, inspectable, and genuinely useful.",
      body: `# Designing AI-Native Products That Users Actually Trust

Trust is not created by saying a model is powerful. It is created when the product makes uncertainty visible, gives users control, and turns AI output into a workflow they can inspect.

## Useful AI products expose their reasoning surface

The interface should show what the system used, what it ignored, and where a user can intervene. This is especially important when AI affects business decisions, customer communication, or money.

## The best experiences pair automation with taste

Automation handles repetition. Taste decides what deserves attention. The craft is in designing the handoff between the two.`,
      tags: ["AI", "Product", "UX"],
      category: "AI Product",
      publishedAt: "2026-05-20",
      readingMinutes: 4,
      sortOrder: 1,
      published: true
    },
    {
      id: "cinematic-interfaces",
      slug: "cinematic-interfaces",
      title: "Cinematic Interfaces Without Performance Debt",
      excerpt:
        "How to use motion, 3D, lighting, and pacing without turning a premium site into a slow one.",
      body: `# Cinematic Interfaces Without Performance Debt

A cinematic interface is not a pile of effects. It is pacing, depth, hierarchy, and restraint.

Use 3D as a focal layer, not wallpaper. Let typography do more work than decoration. Prefer fewer, better transitions and make every motion event reinforce user intent.`,
      tags: ["Frontend", "Motion", "Performance"],
      category: "Design Engineering",
      publishedAt: "2026-04-18",
      readingMinutes: 3,
      sortOrder: 2,
      published: true
    }
  ],
  achievements: [
    {
      id: "lighthouse",
      title: "Performance benchmark",
      description: "Built multiple production frontends with 95+ Lighthouse scores.",
      date: "2026",
      metric: "95+",
      sortOrder: 1,
      published: true
    },
    {
      id: "launches",
      title: "Zero-to-one launches",
      description: "Shipped MVPs and premium web apps for founders and product teams.",
      date: "2025",
      metric: "12",
      sortOrder: 2,
      published: true
    }
  ],
  timeline: [
    {
      id: "start",
      title: "Started building production web products",
      description:
        "Moved from experimental interfaces into commercial applications with real users.",
      date: "2019",
      kind: "career",
      sortOrder: 1,
      published: true
    },
    {
      id: "systems",
      title: "Built multi-product design systems",
      description:
        "Created reusable component architecture and design tokens across SaaS products.",
      date: "2021",
      kind: "project",
      sortOrder: 2,
      published: true
    },
    {
      id: "ai",
      title: "Shifted into AI-native product engineering",
      description:
        "Integrated retrieval, agents, copilots, and model-powered workflows into production apps.",
      date: "2024",
      kind: "career",
      sortOrder: 3,
      published: true
    },
    {
      id: "studio",
      title: "Launched independent product studio practice",
      description:
        "Partnering with ambitious teams on premium, AI-enabled digital products.",
      date: "2026",
      kind: "career",
      sortOrder: 4,
      published: true
    }
  ],
  chatbotKnowledge: [
    {
      id: "availability",
      topic: "Availability",
      content:
        "Currently available for selective projects involving AI products, premium portfolio systems, SaaS dashboards, design systems, and complex frontend builds.",
      tags: ["availability", "services", "contact"],
      sortOrder: 1,
      published: true
    },
    {
      id: "services",
      topic: "Services",
      content:
        "Services include full-stack product engineering, AI feature integration, RAG chatbot design, 3D/interactive frontend work, design systems, admin dashboards, and technical product strategy.",
      tags: ["services", "skills", "projects"],
      sortOrder: 2,
      published: true
    }
  ]
};
