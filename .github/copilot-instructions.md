## Quick context for AI agents

This is a small single-page React app (Vite + TypeScript) built with shadcn-style UI primitives and Tailwind CSS. The product is a GoddyRob "Dedicate me" experience where users create short dedications, optionally upload an image and background music, preview a stylized card, and share a link.

Key entry points and components
- App bootstrap: `src/main.tsx`, `src/App.tsx`
- Page: `src/pages/Index.tsx` — main UX surface that composes the gallery and wizard
- Creation flow: `src/components/CreationWizard.tsx` — multi-step form (message → media → preview/share)
- Media handlers & constraints: `src/components/MediaUploadStep.tsx` — image (<=5MB) and audio (<=10MB) client-side validation + drag/drop
- Visual preview: `src/components/DedicationPreview.tsx` — renders the final card using `dedication.template` colors
- Templates: `src/components/TemplateGallery.tsx` (templates and color schemes live here)

Build / dev / test
- Dev: `npm run dev` (runs `vite`, server on port 8080 per `vite.config.ts`)
- Build: `npm run build` (vite build), `npm run preview` to locally preview production bundle
- Lint: `npm run lint` (ESLint)

Important project conventions & patterns
- Tailwind design tokens live in `src/index.css` using CSS variables (HSL). Change themes by editing `:root` and `.dark` variables. Use existing token names: `--primary`, `--secondary`, `--gradient-hero`, `--shadow-glow`, etc.
- Animations: there are custom utilities in `src/index.css` (e.g. `.animate-fade-in`) and Tailwind plugin `tailwindcss-animate` is enabled. Prefer utility-first CSS and small animation utilities instead of heavy global animations.
- UI primitives follow shadcn-like patterns under `src/components/ui/*` (buttons, inputs, cards). Use those instead of raw HTML to stay consistent with variants and theming.
- Routing: uses `react-router-dom` in `src/App.tsx`. Add new pages under `src/pages` and register routes in `App.tsx` above the catch-all `*` route.

Data flows and ephemeral state
- The creation flow keeps state locally in `CreationWizard` using a `DedicationData` object. Media files are handled client-side (File objects) and previews are data-URIs. There is no server persistence in this codebase — sharing currently generates a client-only URL using `Date.now()` in `handleShare`.
- If adding backend persistence, update `CreationWizard.handleShare` and add API client code (use `@tanstack/react-query` already configured in `App.tsx`).

Where to change visuals to be more colorful / animated (concrete examples)
- Color tokens: edit HSL values in `src/index.css :root` and `.dark` to shift the whole theme.
- Gradients: update `--gradient-primary`, `--gradient-secondary`, `--gradient-hero` in `src/index.css` to more saturated stops.
- Card preview glow: `DedicationPreview` uses `shadow-large` and `glow` tokens — increase `--shadow-glow` in `src/index.css` for a vibrant halo.
- Micro-animations: add `framer-motion` for animated entrance/preview. Minimal change: wrap `DedicationPreview` with a simple motion.div and use `animate-fade-in` class as fallback. Example file to edit: `src/components/DedicationPreview.tsx`.

Common fixes and hotspots
- Image/audio validation: `MediaUploadStep.tsx` enforces file types/sizes. If users report failed uploads on large devices, increase size limits here and update toast messages.
- Missing previews: `DedicationPreview` shows `dedication.template.image` when there is no `imagePreview`. Templates must include `image` and `colors`. See `TemplateGallery.tsx` for examples.
- Sharing flow: current share is client-only. If implementing real share links, add a backend endpoint and store a short token — prefer React Query for cache and mutation handling (`@tanstack/react-query` is already wired).

Developer shortcuts & environment notes
- Vite server is configured to listen on host `::` and port `8080` (see `vite.config.ts`). In dev on Windows you may need to allow firewall access.
- Alias `@` → `src` is configured in `vite.config.ts`. Import using `@/components/...`.
- Fonts: the Tailwind theme references `Playfair Display` and `Poppins`. If fonts look missing, ensure they are loaded in `index.html` or add a preferred CDN link.

Small, safe changes AI agents can make automatically
- Improve vibrancy: tweak HSL token values in `src/index.css` and add one-liner `framer-motion` animations in `DedicationPreview` and `CreationWizard` transitions.
- Improve feedback: replace `setTimeout` placeholder in `CreationWizard.handleNextStep` with a small Promise wrapper or show a loading state (already present). Keep behavior identical.
- Accessibility: ensure `alt` attributes are present on images (already implemented) and that interactive elements use `Button` primitives.

Do not change without human review
- Global token names in `src/index.css` — renaming tokens will break theme usage across the app.
- Routing structure in `src/App.tsx` — keep catch-all last.

If something is unclear, ask these targeted questions
1. Should sharing create a persistent backend-stored link or remain client-only?
2. Any target color palettes or brand assets to use for the vibrant redesign?
3. Are we allowed to add dependencies (e.g., `framer-motion`) or prefer pure Tailwind animations?

If you want, I can: (A) open a PR that adds `framer-motion` and small entrance/hover animations to `DedicationPreview`, (B) generate a vibrant token set for `src/index.css`, or (C) implement backend stubbing for persistent share links using a simple JSON file. Tell me which and I'll proceed.
