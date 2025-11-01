# Copilot / AI agent instructions for this repo

This is a small React + Vite portfolio site using Tailwind. Keep guidance concise and code-aware: prefer minimal, local edits and preserve the project's conventions.

What this repo is
- Tech: Vite (dev server & build), React 18, Tailwind CSS, PostCSS.
- Project layout: `index.html` (Vite HTML template), `src/main.jsx` mounts `App.jsx`, `src/App.jsx` wires theme and sections, components are in `src/components/*`, assets in `src/assets/`.

Key developer workflows (explicit commands)
- Start dev server (HMR): `npm run dev` (Vite, default port 5173). Open http://localhost:5173
- Build for production: `npm run build` (outputs `dist/`)
- Preview production build: `npm run preview`
- Lint: `npm run lint` (uses ESLint configured in repo)

Project-specific patterns and gotchas
- Dark mode: `src/App.jsx` toggles dark mode by adding/removing the `dark` class on `document.documentElement` and sets a `data-theme` attribute. However, `tailwind.config.js` has `darkMode` commented out. Before changing theme-related CSS, verify whether Tailwind's `darkMode: 'class'` is enabled — do not assume it is.
- Accessibility helpers: App uses a skip-link anchor with Tailwind classes `sr-only focus:not-sr-only ...`. Preserve these classes when editing structure.
- Navigation: sections in `App.jsx` use explicit ids (`#home`, `#about`, `#projects`, `#skills`, `#profiles`, `#contact`). When updating `Navbar` or adding links, use those ids for in-page anchors.
- Asset imports: files in `src/assets` use relative imports (e.g. `import reactLogo from './assets/react.svg'`) while `vite.svg` is referenced from root as `/vite.svg`. Keep that distinction when moving assets.

Files to inspect when making changes
- `src/App.jsx` — top-level layout, theme handling, and section ids (primary source of UX behavior)
- `src/main.jsx` — mount point and strict mode; keep strict mode unless there's a clear reason to change it
- `src/components/*` — self-contained UI sections (Hero, Navbar, Projects, etc.)
- `index.html` — Vite template; changes affect meta tags and root markup
- `tailwind.config.js` — content paths and dark mode setting
- `vite.config.js` — plugins used (`@vitejs/plugin-react`, `@tailwindcss/vite`)
- `package.json` — scripts and dependency versions (use `npm run` scripts for dev/build/lint)

Style & change rules for AI agents
- Prefer small, reversible edits and avoid sweeping refactors.
- When adding Tailwind utility classes, follow existing naming/spacing and reuse `max-w-5xl`, `px-4`, etc., used in `App.jsx`.
- If toggling Tailwind `darkMode` or PostCSS config, call out the change in the PR and update `tailwind.config.js` explicitly.
- Run `npm run lint` after edits that modify JS/JSX; fix obvious ESLint errors.

Examples (copy/paste-ready pointers)
- To link navbar to about section, use: `<a href="#about">About</a>` (see `src/App.jsx` for ids)
- Dark-mode toggle in `App.jsx` persists preference with: `localStorage.setItem('darkMode', JSON.stringify(darkMode))` — respect that storage key when reading/writing theme.

If you need to run tests or builds
- There are no unit tests in the repository. Use the dev server (`npm run dev`) for manual verification.
- For production verification: `npm run build` then `npm run preview` and verify site on the preview URL.

When to ask the human
- If you plan to enable Tailwind `darkMode: 'class'` (uncomment or set it), ask for confirmation before changing global CSS behavior.
- If adding new third-party dependencies, open a quick note describing why and the minimal API usage.

If you modify project metadata (title/description) update `index.html` and mention it in the PR description.

Thanks — ask for clarification if any of the section ids, theme behavior, or build expectations are unclear.