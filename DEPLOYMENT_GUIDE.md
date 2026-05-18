# Deployment Guide

## Overview

Stellar Insight Archive Tool is a static Vite application. The fastest deployment path is any host that serves static assets from the generated `dist/` directory.

## Prerequisites

- Node.js 20+
- npm 10+

## Local validation

```bash
npm ci
npm run build
```

Optional local preview:

```bash
npm run preview
```

## Deploy to Vercel

1. Import the repository into Vercel.
2. Keep the framework preset as **Vite**.
3. Use the default build command: `npm run build`.
4. Use the default output directory: `dist`.
5. Deploy.

## Deploy to Netlify

1. Create a new site from the repository.
2. Set the build command to `npm run build`.
3. Set the publish directory to `dist`.
4. Deploy.

## Deploy to GitHub Pages or any static host

1. Run `npm ci`.
2. Run `npm run build`.
3. Upload the contents of `dist/` to the target host.
4. Configure your host to route unknown paths to `index.html` if client-side routing expands beyond the current single route.

## Post-deploy checklist

- Confirm the hero copy and section navigation render correctly.
- Confirm dark-theme styling and card layouts on desktop and mobile widths.
- Confirm documentation files are accessible from the repository landing page.
- Confirm product messaging matches the current go-to-market plan.
