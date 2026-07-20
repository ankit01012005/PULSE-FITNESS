# Pulse Performance

A responsive single-page fitness landing page built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Requirements

- Node.js 20.19+ or 22.12+ (required by the installed Vite version)
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Vite will print the local development URL in the terminal.

## Production build

```bash
npm run build
```

This produces a fully static, deployable site in `dist/`. Preview that build locally with:

```bash
npm run preview
```

## Deployment

No environment variables, server functions, or database configuration are required. Deploy the `dist/` output to any static host.

### Vercel

Import the repository or run `vercel` from the project root. Vercel recognizes Vite automatically. If configuring manually:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

### Netlify

Import the repository and configure:

- Build command: `npm run build`
- Publish directory: `dist`

### GitHub Pages / other static hosts

Run `npm run build` and upload the contents of `dist/`. If deploying under a subpath (for example GitHub Pages), set Vite's `base` option to that repository path before building.

## Project structure

```text
src/
  components/       Reusable page sections and UI primitives
  App.jsx           Landing page composition
  index.css         Global styles, fonts, and design-system utilities
  main.jsx          React entry point
```

## Notes

- Images are delivered from Unsplash, so the deployed site needs normal internet access for images to load.
- The newsletter form is presentational; connect it to an email provider before collecting subscriber data.
