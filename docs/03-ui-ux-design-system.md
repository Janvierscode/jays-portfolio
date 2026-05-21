# UI/UX Design System

## Design Principles

- Premium, minimal, cinematic, and interactive without visual noise.
- Dark mode first, with a polished light mode.
- High contrast, accessible focus states, and readable typography.
- 3D is atmospheric and functional, not a performance liability.
- Admin surfaces are dense, direct, and efficient.

## Visual Language

- Base: near-black graphite dark theme and warm off-white light theme.
- Accent palette: electric cyan, spectral violet, mint, and soft amber used sparingly.
- Surfaces: translucent glass panels with subtle borders, not nested cards.
- Backgrounds: cinematic radial lighting, procedural grid, and particle depth.
- Shape: compact 8px radius for cards and controls.
- Typography: large editorial hero type, compact functional dashboard type.

## Interaction Patterns

- Magnetic CTA buttons.
- Glass navigation and command-palette jumps for primary sections.
- Command palette for quick jumps.
- Smooth scroll-linked reveals.
- Reading progress on long-form pages.
- Keyboard shortcuts:
  - `/`: command palette
  - `Cmd/Ctrl + K`: command palette
  - `Esc`: close overlays

## Motion Rules

- Framer Motion handles route/section/state transitions.
- GSAP handles scroll-triggered timelines where direct timeline control is useful.
- Three.js scene responds to pointer movement with damped camera motion.
- Reduced-motion users receive static fallbacks.
- Expensive effects are disabled on coarse pointers or low device-memory hints.

## Component System

- `Button`: variants for primary, secondary, ghost, danger, icon.
- `GlassPanel`: controlled blur, border, and transparency tokens.
- `SectionHeader`: consistent label, heading, and summary.
- `CommandPalette`: searchable actions and keyboard-first navigation.
- `StatCard`: animated counters with reduced-motion fallback.
- `ProjectCard`: media, tags, result metrics, and interactive hover state.
- `Timeline`: experience and achievements with expandable detail.
- `ChatDock`: floating assistant with suggestions, markdown output, and progressive typing UI.
- `AdminShell`: sidebar, topbar, analytics summary, and collection editor.

## Accessibility

- Semantic landmarks and headings.
- Visible focus rings.
- Keyboard-operable navigation, dialogs, command palette, and chatbot.
- Sufficient color contrast in both themes.
- Motion-reduced alternatives.
- Form labels, validation text, and ARIA live regions for async states.
