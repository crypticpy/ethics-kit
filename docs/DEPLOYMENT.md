# Deployment Guide

This app is a static Vite/React app. It can be deployed to any static host.

## Vercel

Use the README deploy button or create a new Vercel project from the GitHub repository.

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

## Netlify

Use the README deploy button or create a new Netlify site from the GitHub repository.

Build command:

```bash
npm run build
```

Publish directory:

```text
dist
```

## GitHub Pages

The repository includes `.github/workflows/pages.yml`.

For project pages, the workflow sets `VITE_BASE_PATH` to the repository path so asset URLs work under `https://ORG.github.io/REPO/`.

Enable Pages in repository settings and select GitHub Actions as the source.

## Data Warning

Public demo deployments store data in each user's browser local storage. They do not provide authentication, server persistence, audit history, or data protection controls. Do not use a public demo for sensitive assessments.
