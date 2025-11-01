# src — component overview

This folder contains the client-side React code for the portfolio.

Layout and entry points
- `src/main.jsx` mounts `App.jsx` into `#root` in `index.html`.
- `src/App.jsx` is the top-level app: it wires theme handling, a skip link for accessibility, and explicit sections used for in-page navigation.

Important conventions
- Theme: `App.jsx` toggles the `dark` class on `document.documentElement` and persists the boolean in `localStorage` under the `darkMode` key.
- Section IDs: `App.jsx` exposes sections with ids `home`, `about`, `projects`, `skills`, `profiles`, `contact`. Keep `Navbar.jsx` anchor hrefs in sync with these ids.
- Assets: SVGs living in `src/assets` are imported relatively (e.g. `import reactLogo from './assets/react.svg'`). The Vite logo (`/vite.svg`) is referenced from the project root — keep that pattern when moving assets.

Developer workflow
- Start dev server: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`
- Lint: `npm run lint`

Where to look when changing UI
- `src/components/Navbar.jsx` — top navigation and dark-mode toggle
- `src/components/Hero.jsx` — landing section
- `src/components/Projects.jsx` — project list
- `src/components/Skills.jsx` — skill badges
- `src/components/CodingProfiles.jsx` — external links to coding sites
- `src/components/Contact.jsx` — contact form or links

Notes
- Tailwind dark mode is configured as class-based in `tailwind.config.js`. Changing that is a repo-wide behavior change — confirm before toggling.
